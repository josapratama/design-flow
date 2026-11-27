import { describe, it, expect } from "bun:test";
import {
  db,
  checkpointDb,
  getDbStats,
  backupDatabase,
  listBackups,
  pruneOldBackups,
  deleteBackupFile,
  logActivity,
  getProjectActivities,
  vacuumIncremental,
  pruneOldActivityLogs,
  checkDbIntegrity,
  restoreDatabaseFromBackup,
  genId,
} from "../server/db";
import { registerUser, verifyToken, getUserIdFromToken } from "../server/auth";
import { handleUpload, detectImageFormat, sanitizeSvg } from "../server/routes/upload";
import { handleProjects } from "../server/routes/projects";
import { handleTemplates } from "../server/routes/templates";
import { existsSync, unlinkSync, writeFileSync } from "fs";

describe("DesignFlow Server & Backend Functionality", () => {
  it("SQLite database is initialized and has required tables and indexes", () => {
    const tables = db
      .query("SELECT name FROM sqlite_master WHERE type='table'")
      .all() as { name: string }[];
    const names = tables.map((t) => t.name);
    expect(names).toContain("users");
    expect(names).toContain("projects");
    expect(names).toContain("templates");
    expect(names).toContain("project_versions");
    expect(names).toContain("activity_logs");

    const indexes = db
      .query("SELECT name FROM sqlite_master WHERE type='index'")
      .all() as { name: string }[];
    const idxNames = indexes.map((i) => i.name);
    expect(idxNames).toContain("idx_projects_user_id");
    expect(idxNames).toContain("idx_projects_share_id");
    expect(idxNames).toContain("idx_templates_downloads");
    expect(idxNames).toContain("idx_project_versions_project_id");
    expect(idxNames).toContain("idx_activity_logs_project");

    // Test stats and checkpoint
    checkpointDb();
    const stats = getDbStats();
    expect(stats.userCount).toBeGreaterThanOrEqual(1);
    expect(stats.versionCount).toBeGreaterThanOrEqual(0);
    expect(stats.activityCount).toBeGreaterThanOrEqual(0);
  });

  it("Auth: registers a new user with token and verifies correctly (legacy passwordless)", () => {
    const testUsername = `user_${Date.now()}`;
    const registered = registerUser(testUsername);
    expect(registered.userId).toBeDefined();
    expect(registered.username).toBe(testUsername);
    expect(registered.token).toBeDefined();
    expect(typeof registered.token).toBe("string");

    // Verify valid token
    const verified = verifyToken(registered.token);
    expect(verified).not.toBeNull();
    expect(verified?.username).toBe(testUsername);
    expect(verified?.userId).toBe(registered.userId);

    expect(getUserIdFromToken(registered.token)).toBe(registered.userId);

    // Verify invalid token returns null
    const invalid = verifyToken("invalid_fake_token_123");
    expect(invalid).toBeNull();
  });

  it("Auth: registers and logs in with Argon2id password hash protection", () => {
    const passUsername = `secure_user_${Date.now()}`;
    const password = "SuperSecretPassword123!";

    // Register with password
    const registered = registerUser(passUsername, password);
    expect(registered.userId).toBeDefined();

    // Re-login with correct password succeeds
    const loggedIn = registerUser(passUsername, password);
    expect(loggedIn.token).toBe(registered.token);

    // Re-login with wrong password throws error
    expect(() => registerUser(passUsername, "WrongPassword")).toThrow();

    // Re-login without password throws error
    expect(() => registerUser(passUsername)).toThrow();
  });

  it("Database: can insert, query, update, soft-delete, and restore projects", () => {
    const user = registerUser(`proj_${Date.now()}`);
    const projectId = `proj_${Date.now()}`;
    const testData = JSON.stringify({ slides: [{ id: "s1", title: "Slide 1" }] });

    // 1. Insert project
    db.prepare(`
      INSERT INTO projects (id, user_id, title, data_json, share_id, is_deleted, updated_at)
      VALUES (?, ?, ?, ?, ?, 0, ?)
    `).run(projectId, user.userId, "Test Project", testData, null, Date.now());

    // 2. Query active project
    const row = db.prepare("SELECT * FROM projects WHERE id = ? AND is_deleted = 0").get(projectId) as any;
    expect(row).toBeDefined();
    expect(row.title).toBe("Test Project");
    expect(row.is_deleted).toBe(0);

    // 3. Update project
    db.prepare("UPDATE projects SET title = ? WHERE id = ?").run("Updated Title", projectId);
    const updated = db.prepare("SELECT title FROM projects WHERE id = ?").get(projectId) as any;
    expect(updated.title).toBe("Updated Title");

    // 4. Soft delete project
    db.prepare("UPDATE projects SET is_deleted = 1, deleted_at = ? WHERE id = ?").run(Date.now(), projectId);
    const activeAfterDelete = db.prepare("SELECT * FROM projects WHERE id = ? AND is_deleted = 0").get(projectId);
    expect(activeAfterDelete).toBeNull();

    const inTrash = db.prepare("SELECT * FROM projects WHERE id = ? AND is_deleted = 1").get(projectId) as any;
    expect(inTrash).toBeDefined();
    expect(inTrash.title).toBe("Updated Title");

    // 5. Restore project
    db.prepare("UPDATE projects SET is_deleted = 0, deleted_at = NULL WHERE id = ?").run(projectId);
    const restored = db.prepare("SELECT * FROM projects WHERE id = ? AND is_deleted = 0").get(projectId) as any;
    expect(restored).toBeDefined();

    // 6. Permanent Delete
    db.prepare("DELETE FROM projects WHERE id = ?").run(projectId);
    const deleted = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId);
    expect(deleted).toBeNull();
  });

  it("Project Versioning: creates auto initial version, manual checkpoints, and restores", async () => {
    const user = registerUser(`ver_user_${Date.now()}`);
    const authHeaders = {
      Authorization: `Bearer ${user.token}`,
      "Content-Type": "application/json",
    };

    // 1. Create project via handleProjects
    const createReq = new Request("http://localhost:4000/api/projects", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        title: "Versioned Pitch Deck",
        slides: [{ id: "v1_slide", text: "Original Content" }],
      }),
    });
    const createRes = await handleProjects(createReq, "/api/projects");
    expect(createRes.status).toBe(200);
    const createData = (await createRes.json()) as any;
    const projId = createData.id;
    expect(projId).toBeDefined();

    // 2. Check that Initial Version 1 was automatically created
    const listVerReq = new Request(`http://localhost:4000/api/projects/${projId}/versions`, {
      method: "GET",
      headers: authHeaders,
    });
    const listVerRes = await handleProjects(listVerReq, `/api/projects/${projId}/versions`);
    expect(listVerRes.status).toBe(200);
    const verListData = (await listVerRes.json()) as any;
    expect(verListData.versions.length).toBe(1);
    expect(verListData.versions[0].version_num).toBe(1);
    const ver1Id = verListData.versions[0].id;

    // 3. Create a manual version checkpoint
    const checkpointReq = new Request(`http://localhost:4000/api/projects/${projId}/versions`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        title: "Major Milestone v2",
        data: { slides: [{ id: "v2_slide", text: "Second Generation" }] },
      }),
    });
    const checkpointRes = await handleProjects(checkpointReq, `/api/projects/${projId}/versions`);
    expect(checkpointRes.status).toBe(200);
    const checkpointData = (await checkpointRes.json()) as any;
    expect(checkpointData.version.version_num).toBe(2);
    expect(checkpointData.version.title).toBe("Major Milestone v2");
    const ver2Id = checkpointData.version.id;

    // 4. Fetch specific version details
    const getVerReq = new Request(`http://localhost:4000/api/projects/${projId}/versions/${ver2Id}`, {
      method: "GET",
      headers: authHeaders,
    });
    const getVerRes = await handleProjects(getVerReq, `/api/projects/${projId}/versions/${ver2Id}`);
    expect(getVerRes.status).toBe(200);
    const ver2Details = (await getVerRes.json()) as any;
    expect(ver2Details.data.slides[0].text).toBe("Second Generation");

    // 5. Restore back to version 1
    const restoreReq = new Request(`http://localhost:4000/api/projects/${projId}/versions/${ver1Id}/restore`, {
      method: "POST",
      headers: authHeaders,
    });
    const restoreRes = await handleProjects(restoreReq, `/api/projects/${projId}/versions/${ver1Id}/restore`);
    expect(restoreRes.status).toBe(200);

    // 6. Verify main project now contains version 1's content
    const getProjReq = new Request(`http://localhost:4000/api/projects/${projId}`, {
      method: "GET",
      headers: authHeaders,
    });
    const getProjRes = await handleProjects(getProjReq, `/api/projects/${projId}`);
    const projCurrent = (await getProjRes.json()) as any;
    expect(projCurrent.slides[0].text).toBe("Original Content");
  });

  it("Activity Logs: logs actions on creation, update, and retrieves project audit trail", async () => {
    const user = registerUser(`audit_user_${Date.now()}`);
    const authHeaders = {
      Authorization: `Bearer ${user.token}`,
      "Content-Type": "application/json",
    };

    // 1. Create project
    const createReq = new Request("http://localhost:4000/api/projects", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        title: "Audit Deck Test",
        slides: [],
      }),
    });
    const createRes = await handleProjects(createReq, "/api/projects");
    const { id: projId } = (await createRes.json()) as any;

    // 2. Update project
    const updateReq = new Request(`http://localhost:4000/api/projects/${projId}`, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({
        title: "Audit Deck Renamed",
        slides: [],
      }),
    });
    await handleProjects(updateReq, `/api/projects/${projId}`);

    // 3. Query activities
    const actReq = new Request(`http://localhost:4000/api/projects/${projId}/activities`, {
      method: "GET",
      headers: authHeaders,
    });
    const actRes = await handleProjects(actReq, `/api/projects/${projId}/activities`);
    expect(actRes.status).toBe(200);
    const actData = (await actRes.json()) as any;
    expect(actData.activities.length).toBeGreaterThanOrEqual(2);
    expect(actData.activities[0].action).toBe("PROJECT_UPDATED");
    expect(actData.activities[1].action).toBe("PROJECT_CREATED");
  });

  it("Protected Share Links: requires password when set, verifies password & handles expiration", async () => {
    const user = registerUser(`share_user_${Date.now()}`);
    const authHeaders = {
      Authorization: `Bearer ${user.token}`,
      "Content-Type": "application/json",
    };

    // 1. Create project with password and expiry
    const expiresTomorrow = Math.floor(Date.now() / 1000) + 86400;
    const createReq = new Request("http://localhost:4000/api/projects", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        title: "Confidential Strategy",
        share_password: "ClientPassword123!",
        share_expires_at: expiresTomorrow,
        slides: [{ id: "conf", text: "Top Secret" }],
      }),
    });
    const createRes = await handleProjects(createReq, "/api/projects");
    const { id: projId, shareId } = (await createRes.json()) as any;

    // 2. Fetch without password returns 401 with is_password_protected: true
    const sharedNoPassReq = new Request(`http://localhost:4000/api/shared/${shareId}`);
    const sharedNoPassRes = await handleProjects(sharedNoPassReq, `/api/shared/${shareId}`);
    expect(sharedNoPassRes.status).toBe(401);
    const noPassData = (await sharedNoPassRes.json()) as any;
    expect(noPassData.is_password_protected).toBe(true);

    // 3. Fetch with wrong password returns 401
    const sharedWrongReq = new Request(`http://localhost:4000/api/shared/${shareId}`, {
      headers: { "X-Share-Password": "WrongPassword!" },
    });
    const sharedWrongRes = await handleProjects(sharedWrongReq, `/api/shared/${shareId}`);
    expect(sharedWrongRes.status).toBe(401);

    // 4. Fetch with correct password in header returns project data
    const sharedCorrectReq = new Request(`http://localhost:4000/api/shared/${shareId}`, {
      headers: { "X-Share-Password": "ClientPassword123!" },
    });
    const sharedCorrectRes = await handleProjects(sharedCorrectReq, `/api/shared/${shareId}`);
    expect(sharedCorrectRes.status).toBe(200);
    const sharedData = (await sharedCorrectRes.json()) as any;
    expect(sharedData.slides[0].text).toBe("Top Secret");

    // 5. Test unlock endpoint POST /api/shared/:shareId/unlock
    const unlockReq = new Request(`http://localhost:4000/api/shared/${shareId}/unlock`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: "ClientPassword123!" }),
    });
    const unlockRes = await handleProjects(unlockReq, `/api/shared/${shareId}/unlock`);
    expect(unlockRes.status).toBe(200);
    const unlockData = (await unlockRes.json()) as any;
    expect(unlockData.ok).toBe(true);
    expect(unlockData.project.slides[0].text).toBe("Top Secret");

    // 6. Test expiration (simulate expired project)
    const pastTime = Math.floor(Date.now() / 1000) - 3600;
    db.prepare("UPDATE projects SET share_expires_at = ? WHERE id = ?").run(pastTime, projId);

    const expiredReq = new Request(`http://localhost:4000/api/shared/${shareId}`);
    const expiredRes = await handleProjects(expiredReq, `/api/shared/${shareId}`);
    expect(expiredRes.status).toBe(410);
    const expiredData = (await expiredRes.json()) as any;
    expect(expiredData.expired).toBe(true);
  });

  it("Search, Filter, & Pagination: supports query parameters on projects and templates", async () => {
    const user = registerUser(`search_user_${Date.now()}`);
    const authHeaders = {
      Authorization: `Bearer ${user.token}`,
      "Content-Type": "application/json",
    };

    // Insert test projects
    for (let i = 1; i <= 5; i++) {
      db.prepare(`
        INSERT INTO projects (id, user_id, title, data_json, share_id, is_deleted, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, 0, ?, ?)
      `).run(`p_search_${i}_${Date.now()}`, user.userId, `Marketing Proposal Part ${i}`, "{}", `sh_${i}_${Date.now()}`, i, i);
    }
    // And one unmatched project
    db.prepare(`
      INSERT INTO projects (id, user_id, title, data_json, share_id, is_deleted, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 0, ?, ?)
    `).run(`p_other_${Date.now()}`, user.userId, "Finance Balance Sheet", "{}", `sh_other_${Date.now()}`, 10, 10);

    // Search query on projects: q=Marketing
    const projSearchReq = new Request("http://localhost:4000/api/projects?q=Marketing&limit=3&page=1", {
      headers: authHeaders,
    });
    const projSearchRes = await handleProjects(projSearchReq, "/api/projects");
    expect(projSearchRes.status).toBe(200);
    const projSearchResult = (await projSearchRes.json()) as any;
    expect(projSearchResult.pagination.total).toBe(5);
    expect(projSearchResult.projects.length).toBe(3);
    expect(projSearchResult.pagination.totalPages).toBe(2);

    // Search query on templates
    const tmplSearchReq = new Request("http://localhost:4000/api/templates?category=all&limit=10&page=1");
    const tmplSearchRes = await handleTemplates(tmplSearchReq, "/api/templates");
    expect(tmplSearchRes.status).toBe(200);
    const tmplSearchResult = (await tmplSearchRes.json()) as any;
    expect(tmplSearchResult.templates.length).toBeGreaterThanOrEqual(1);
    expect(tmplSearchResult.pagination).toBeDefined();
    expect(tmplSearchResult.pagination.limit).toBe(10);
  });

  it("Database Snapshot & Retention Pruning: creates backup, prunes old files, and deletes safely", () => {
    // 1. Create backup
    const backup = backupDatabase();
    expect(backup.filename).toMatch(/^designflow_backup_\d+\.db$/);
    expect(existsSync(backup.path)).toBe(true);
    expect(backup.size).toBeGreaterThan(0);

    // 2. List backups
    const backups = listBackups();
    expect(backups.length).toBeGreaterThanOrEqual(1);
    expect(backups[0].filename).toBe(backup.filename);

    // 3. Test retention pruning (simulate old backup file)
    const fakeOldFilename = `designflow_backup_${Date.now() - 30 * 86400 * 1000}.db`;
    const fakeOldPath = `server/backups/${fakeOldFilename}`;
    writeFileSync(fakeOldPath, "fake sqlite data");
    expect(existsSync(fakeOldPath)).toBe(true);

    const pruneResult = pruneOldBackups(7, 1);
    expect(pruneResult.remainingCount).toBeGreaterThanOrEqual(1);

    // Clean up created test backup file
    deleteBackupFile(backup.filename);
    expect(existsSync(backup.path)).toBe(false);

    if (existsSync(fakeOldPath)) {
      unlinkSync(fakeOldPath);
    }
  });

  it("Delta Element Patching: patches specific element without full deck rewrite", async () => {
    const user = registerUser(`delta_user_${Date.now()}`);
    const authHeaders = {
      Authorization: `Bearer ${user.token}`,
      "Content-Type": "application/json",
    };

    // 1. Create project with multiple elements
    const createReq = new Request("http://localhost:4000/api/projects", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        title: "Delta Test Deck",
        slides: [
          {
            id: "s1",
            elements: [
              { id: "el_box", type: "rect", fill: "#ffffff", x: 10, y: 20 },
              { id: "el_txt", type: "text", content: "Original Text" },
            ],
          },
        ],
      }),
    });
    const createRes = await handleProjects(createReq, "/api/projects");
    const { id: projId } = (await createRes.json()) as any;

    // 2. Patch specific element
    const patchReq = new Request(`http://localhost:4000/api/projects/${projId}/element/el_box`, {
      method: "PATCH",
      headers: authHeaders,
      body: JSON.stringify({ fill: "#ff0000", x: 150 }),
    });
    const patchRes = await handleProjects(patchReq, `/api/projects/${projId}/element/el_box`);
    expect(patchRes.status).toBe(200);

    // 3. Fetch project and verify element updated
    const getReq = new Request(`http://localhost:4000/api/projects/${projId}`, {
      method: "GET",
      headers: authHeaders,
    });
    const getRes = await handleProjects(getReq, `/api/projects/${projId}`);
    const updatedProj = (await getRes.json()) as any;
    const box = updatedProj.slides[0].elements.find((e: any) => e.id === "el_box");
    expect(box.fill).toBe("#ff0000");
    expect(box.x).toBe(150);
    expect(box.y).toBe(20); // preserved original prop
  });

  it("Portable Project Bundle: exports bundle and imports cleanly with assets", async () => {
    const user = registerUser(`bundle_user_${Date.now()}`);
    const authHeaders = {
      Authorization: `Bearer ${user.token}`,
      "Content-Type": "application/json",
    };

    // 1. Create project
    const createReq = new Request("http://localhost:4000/api/projects", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        title: "Master Keynote Deck",
        slides: [{ id: "slide_master", elements: [] }],
      }),
    });
    const createRes = await handleProjects(createReq, "/api/projects");
    const { id: projId } = (await createRes.json()) as any;

    // 2. Export bundle
    const exportReq = new Request(`http://localhost:4000/api/projects/${projId}/bundle`, {
      method: "GET",
      headers: authHeaders,
    });
    const exportRes = await handleProjects(exportReq, `/api/projects/${projId}/bundle`);
    expect(exportRes.status).toBe(200);
    const bundleData = (await exportRes.json()) as any;
    expect(bundleData.version).toBe("2.3.0");
    expect(bundleData.project.title).toBe("Master Keynote Deck");

    // 3. Import bundle
    const importReq = new Request("http://localhost:4000/api/projects/import-bundle", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify(bundleData),
    });
    const importRes = await handleProjects(importReq, "/api/projects/import-bundle");
    expect(importRes.status).toBe(200);
    const importResult = (await importRes.json()) as any;
    expect(importResult.id).toBeDefined();
    expect(importResult.title).toContain("Master Keynote Deck");
  });

  it("Media Upload: processes multipart/form-data image and returns static URL", async () => {
    const fakeImageBuffer = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]); // PNG header
    const blob = new Blob([fakeImageBuffer], { type: "image/png" });
    const formData = new FormData();
    formData.append("file", blob, "test_logo.png");

    const req = new Request("http://localhost:4000/api/upload", {
      method: "POST",
      body: formData,
    });

    const res = await handleUpload(req);
    expect(res.status).toBe(200);

    const data = (await res.json()) as any;
    expect(data.ok).toBe(true);
    expect(data.url).toMatch(/^\/uploads\/img_/);
    expect(data.filename).toBeDefined();

    // Verify file exists on disk
    const filePath = `server/uploads/${data.filename}`;
    expect(existsSync(filePath)).toBe(true);

    // Cleanup
    if (existsSync(filePath)) {
      unlinkSync(filePath);
    }
  });

  it("CSPRNG genId generates high-entropy cryptographic identifiers", () => {
    const id1 = genId("tok");
    const id2 = genId("tok");
    expect(id1).toMatch(/^tok_/);
    expect(id2).toMatch(/^tok_/);
    expect(id1).not.toBe(id2);
    expect(id1.length).toBeGreaterThanOrEqual(18);
  });

  it("Maintenance & Database: incremental vacuum and log pruning execute cleanly", () => {
    const pages = vacuumIncremental(50);
    expect(pages).toBe(50);

    const pruneResult = pruneOldActivityLogs(90);
    expect(pruneResult.deletedCount).toBeGreaterThanOrEqual(0);
  });

  it("Optimistic Concurrency Control: detects edit conflict and returns 409", async () => {
    const user = registerUser(`opt_user_${Date.now()}`);
    const headers = {
      Authorization: `Bearer ${user.token}`,
      "Content-Type": "application/json",
    };

    // 1. Create project
    const createReq = new Request("http://localhost:4000/api/projects", {
      method: "POST",
      headers,
      body: JSON.stringify({
        title: "Conflict Test Project",
        slides: [{ id: "slide_1", elements: [] }],
      }),
    });
    const createRes = await handleProjects(createReq, "/api/projects");
    const { id: projId } = (await createRes.json()) as any;

    // 2. Fetch project to get current updatedAt
    const getReq = new Request(`http://localhost:4000/api/projects/${projId}`, {
      method: "GET",
      headers,
    });
    const getRes = await handleProjects(getReq, `/api/projects/${projId}`);
    const projData = (await getRes.json()) as any;
    const initialUpdatedAt = projData._meta.updatedAt;
    expect(initialUpdatedAt).toBeDefined();

    // 3. Update with correct expected_updated_at (should succeed)
    const updateReq = new Request(`http://localhost:4000/api/projects/${projId}`, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        title: "Updated Title",
        slides: [{ id: "slide_1", elements: [] }],
        expected_updated_at: initialUpdatedAt,
      }),
    });
    const updateRes = await handleProjects(updateReq, `/api/projects/${projId}`);
    expect(updateRes.status).toBe(200);

    // 4. Update with outdated expected_updated_at (should conflict with 409)
    const outdatedReq = new Request(`http://localhost:4000/api/projects/${projId}`, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        title: "Outdated Overwrite Attempt",
        slides: [],
        expected_updated_at: initialUpdatedAt - 500, // old timestamp
      }),
    });
    const outdatedRes = await handleProjects(outdatedReq, `/api/projects/${projId}`);
    expect(outdatedRes.status).toBe(409);
    const conflictBody = (await outdatedRes.json()) as any;
    expect(conflictBody.conflict).toBe(true);
  });

  it("Security & Media: detects image magic bytes and sanitizes SVG", () => {
    // 1. Magic bytes PNG
    const pngBuf = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
    const detectedPng = detectImageFormat(pngBuf);
    expect(detectedPng.valid).toBe(true);
    expect(detectedPng.ext).toBe("png");

    // 2. Reject fake file (e.g. text/script masquerading as image)
    const fakeBuf = new TextEncoder().encode("console.log('malicious script');");
    const detectedFake = detectImageFormat(fakeBuf);
    expect(detectedFake.valid).toBe(false);

    // 3. SVG Sanitizer strips scripts and event handlers
    const dirtySvg = `<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><circle cx="50" cy="50" r="40"/><script>evil()</script><foreignObject>hack</foreignObject></svg>`;
    const cleanSvg = sanitizeSvg(dirtySvg);
    expect(cleanSvg).not.toContain("<script>");
    expect(cleanSvg).not.toContain("onload=");
    expect(cleanSvg).not.toContain("<foreignObject>");
    expect(cleanSvg).toContain("<circle");
  });

  it("Security & Media: SHA-256 deduplication reuses identical images", async () => {
    const fakeImageBuffer = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x01, 0x02, 0x03]);
    const blob1 = new Blob([fakeImageBuffer], { type: "image/png" });
    const formData1 = new FormData();
    formData1.append("file", blob1, "dup_test.png");

    const req1 = new Request("http://localhost:4000/api/upload", { method: "POST", body: formData1 });
    const res1 = await handleUpload(req1);
    const data1 = (await res1.json()) as any;
    expect(data1.ok).toBe(true);

    // Upload same image again
    const blob2 = new Blob([fakeImageBuffer], { type: "image/png" });
    const formData2 = new FormData();
    formData2.append("file", blob2, "another_name.png");

    const req2 = new Request("http://localhost:4000/api/upload", { method: "POST", body: formData2 });
    const res2 = await handleUpload(req2);
    const data2 = (await res2.json()) as any;
    expect(data2.ok).toBe(true);
    expect(data2.filename).toBe(data1.filename);
    expect(data2.deduplicated).toBe(true);

    // Cleanup
    const filePath = `server/uploads/${data1.filename}`;
    if (existsSync(filePath)) unlinkSync(filePath);
  });

  it("Shared View Analytics & Slide Content Search", async () => {
    // Database integrity check
    const integrity = checkDbIntegrity();
    expect(integrity.ok).toBe(true);

    const user = registerUser(`deep_search_user_${Date.now()}`);
    const headers = {
      Authorization: `Bearer ${user.token}`,
      "Content-Type": "application/json",
    };

    // Create project with unique text deep in slide elements
    const uniqueKeyword = `SecretRoadmap_${Date.now()}`;
    const createReq = new Request("http://localhost:4000/api/projects", {
      method: "POST",
      headers,
      body: JSON.stringify({
        title: "Standard Deck",
        slides: [
          {
            id: "slide_roadmap",
            elements: [{ id: "el_text", type: "text", content: `Contains ${uniqueKeyword}` }],
          },
        ],
      }),
    });
    const createRes = await handleProjects(createReq, "/api/projects");
    const { id: projId, share_id: shareId } = (await createRes.json()) as any;

    // Search by slide content keyword (not in title)
    const searchReq = new Request(`http://localhost:4000/api/projects?q=${uniqueKeyword}`, {
      method: "GET",
      headers,
    });
    const searchRes = await handleProjects(searchReq, "/api/projects");
    const searchData = (await searchRes.json()) as any;
    expect(searchData.projects.length).toBe(1);
    expect(searchData.projects[0].id).toBe(projId);

    // Access shared presentation and verify viewCount increases
    if (shareId) {
      const shareReq = new Request(`http://localhost:4000/api/shared/${shareId}`, { method: "GET" });
      const shareRes = await handleProjects(shareReq, `/api/shared/${shareId}`);
      expect(shareRes.status).toBe(200);
      const shareData = (await shareRes.json()) as any;
      expect(shareData._meta.viewCount).toBeGreaterThanOrEqual(1);
    }
  });

  it("Server-Side Project Duplication: instantly clones project with initial version", async () => {
    const user = registerUser(`dup_user_${Date.now()}`);
    const headers = {
      Authorization: `Bearer ${user.token}`,
      "Content-Type": "application/json",
    };

    // 1. Create original project
    const createReq = new Request("http://localhost:4000/api/projects", {
      method: "POST",
      headers,
      body: JSON.stringify({
        title: "Master Pitch Deck",
        slides: [{ id: "slide_original", elements: [] }],
      }),
    });
    const createRes = await handleProjects(createReq, "/api/projects");
    const { id: origId } = (await createRes.json()) as any;

    // 2. Duplicate via server endpoint
    const dupReq = new Request(`http://localhost:4000/api/projects/${origId}/duplicate`, {
      method: "POST",
      headers,
    });
    const dupRes = await handleProjects(dupReq, `/api/projects/${origId}/duplicate`);
    expect(dupRes.status).toBe(200);
    const dupData = (await dupRes.json()) as any;
    expect(dupData.ok).toBe(true);
    expect(dupData.id).toBeDefined();
    expect(dupData.id).not.toBe(origId);
    expect(dupData.title).toBe("Master Pitch Deck (Salinan)");
    expect(dupData.share_id).toBeDefined();

    // Verify both projects exist in DB
    const listReq = new Request("http://localhost:4000/api/projects", { method: "GET", headers });
    const listRes = await handleProjects(listReq, "/api/projects");
    const listData = (await listRes.json()) as any;
    const titles = listData.projects.map((p: any) => p.title);
    expect(titles).toContain("Master Pitch Deck");
    expect(titles).toContain("Master Pitch Deck (Salinan)");
  });

  it("Brute-Force Guard: locks out after 5 consecutive incorrect passwords with 429", async () => {
    const user = registerUser(`brute_guard_user_${Date.now()}`);
    const headers = {
      Authorization: `Bearer ${user.token}`,
      "Content-Type": "application/json",
    };

    // 1. Create project with protected password
    const createReq = new Request("http://localhost:4000/api/projects", {
      method: "POST",
      headers,
      body: JSON.stringify({
        title: "Top Secret Presentation",
        slides: [],
        share_password: "SuperSecretPassword123",
      }),
    });
    const createRes = await handleProjects(createReq, "/api/projects");
    const createJson = (await createRes.json()) as any;
    const shareId = createJson.shareId || createJson.share_id;
    expect(shareId).toBeDefined();

    const unlockHeaders = {
      "Content-Type": "application/json",
      "X-Forwarded-For": `203.0.113.${Math.floor(Math.random() * 200 + 10)}`, // unique test IP
    };

    // 2. Submit 5 wrong passwords
    for (let i = 0; i < 5; i++) {
      const wrongReq = new Request(`http://localhost:4000/api/shared/${shareId}/unlock`, {
        method: "POST",
        headers: unlockHeaders,
        body: JSON.stringify({ password: `WrongAttempt_${i}` }),
      });
      const wrongRes = await handleProjects(wrongReq, `/api/shared/${shareId}/unlock`);
      if (i < 4) {
        expect(wrongRes.status).toBe(401);
      } else {
        // 5th failed attempt triggers lockout
        expect(wrongRes.status).toBe(401);
      }
    }

    // 3. 6th attempt should be blocked with 429 Too Many Attempts
    const lockedReq = new Request(`http://localhost:4000/api/shared/${shareId}/unlock`, {
      method: "POST",
      headers: unlockHeaders,
      body: JSON.stringify({ password: "SuperSecretPassword123" }), // even with right password, locked out!
    });
    const lockedRes = await handleProjects(lockedReq, `/api/shared/${shareId}/unlock`);
    expect(lockedRes.status).toBe(429);
    const lockedBody = (await lockedRes.json()) as any;
    expect(lockedBody.locked).toBe(true);
    expect(lockedBody.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("Disaster Recovery: creates snapshot and restores database safely", () => {
    // 1. Create a known snapshot
    const backup = backupDatabase();
    expect(backup.filename).toBeDefined();
    expect(backup.size).toBeGreaterThan(0);

    // 2. Perform restore from that snapshot
    const restoreRes = restoreDatabaseFromBackup(backup.filename);
    expect(restoreRes.ok).toBe(true);
    expect(restoreRes.backupFilename).toBe(backup.filename);

    // 3. Clean up backup file
    deleteBackupFile(backup.filename);
  });
});
