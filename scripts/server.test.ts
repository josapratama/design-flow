import { describe, it, expect } from "bun:test";
import { db } from "../server/db";
import { registerUser, verifyToken, getUserIdFromToken } from "../server/auth";

describe("DesignFlow Server & Backend Functionality", () => {
  it("SQLite database is initialized and has required tables", () => {
    const tables = db
      .query("SELECT name FROM sqlite_master WHERE type='table'")
      .all() as { name: string }[];
    const names = tables.map((t) => t.name);
    expect(names).toContain("users");
    expect(names).toContain("projects");
    expect(names).toContain("templates");
  });

  it("Auth: registers a new user with token and verifies correctly", () => {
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

  it("Database: can insert, query, update, and delete projects", () => {
    const user = registerUser(`proj_${Date.now()}`);
    const projectId = `proj_${Date.now()}`;
    const testData = JSON.stringify({ slides: [{ id: "s1", title: "Slide 1" }] });

    // Insert project
    db.prepare(`
      INSERT INTO projects (id, user_id, title, data_json, share_id, updated_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(projectId, user.userId, "Test Project", testData, null, Date.now());

    // Query project
    const row = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId) as any;
    expect(row).toBeDefined();
    expect(row.title).toBe("Test Project");
    expect(row.user_id).toBe(user.userId);

    // Update project
    db.prepare("UPDATE projects SET title = ? WHERE id = ?").run("Updated Title", projectId);
    const updated = db.prepare("SELECT title FROM projects WHERE id = ?").get(projectId) as any;
    expect(updated.title).toBe("Updated Title");

    // Delete project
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
});
