import { describe, it, expect } from "bun:test";
import { db, checkpointDb, getDbStats } from "../server/db";
import { registerUser, verifyToken, getUserIdFromToken } from "../server/auth";
import { handleUpload } from "../server/routes/upload";
import { existsSync, unlinkSync } from "fs";

describe("DesignFlow Server & Backend Functionality", () => {
  it("SQLite database is initialized and has required tables and indexes", () => {
    const tables = db
      .query("SELECT name FROM sqlite_master WHERE type='table'")
      .all() as { name: string }[];
    const names = tables.map((t) => t.name);
    expect(names).toContain("users");
    expect(names).toContain("projects");
    expect(names).toContain("templates");

    const indexes = db
      .query("SELECT name FROM sqlite_master WHERE type='index'")
      .all() as { name: string }[];
    const idxNames = indexes.map((i) => i.name);
    expect(idxNames).toContain("idx_projects_user_id");
    expect(idxNames).toContain("idx_projects_share_id");
    expect(idxNames).toContain("idx_templates_downloads");

    // Test stats and checkpoint
    checkpointDb();
    const stats = getDbStats();
    expect(stats.userCount).toBeGreaterThanOrEqual(1);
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

  it("Database: can manage templates (insert, query, download increment)", () => {
    const user = registerUser(`tpl_${Date.now()}`);
    const tplId = `tpl_${Date.now()}`;
    const tplData = JSON.stringify({ slides: [] });

    // Insert template
    db.prepare(`
      INSERT INTO templates (id, user_id, name, category, description, data_json, downloads)
      VALUES (?, ?, ?, ?, ?, ?, 0)
    `).run(tplId, user.userId, "Awesome Template", "slide", "Description", tplData);

    const row = db.prepare("SELECT * FROM templates WHERE id = ?").get(tplId) as any;
    expect(row).toBeDefined();
    expect(row.name).toBe("Awesome Template");
    expect(row.downloads).toBe(0);

    // Increment downloads
    db.prepare("UPDATE templates SET downloads = downloads + 1 WHERE id = ?").run(tplId);
    const incremented = db.prepare("SELECT downloads FROM templates WHERE id = ?").get(tplId) as any;
    expect(incremented.downloads).toBe(1);

    // Cleanup
    db.prepare("DELETE FROM templates WHERE id = ?").run(tplId);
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

    const data = await res.json() as any;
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
});
