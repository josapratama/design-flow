import { describe, it, expect } from "bun:test";
import {
  POSTGRES_TABLES_DDL,
  convertSqliteToPostgres,
  getPostgresConnectionUrl,
} from "../server/pg";
import {
  db,
  getDatabaseEngine,
  isPostgresActive,
  checkDbIntegrity,
  getDbStats,
  getDetailedDbStatus,
  hydrateFromPostgres,
  exportDatabaseToJson,
  exportDatabaseToPgSql,
  importDatabaseFromJson,
  queryRows,
  queryOne,
  execute,
} from "../server/db";

describe("PostgreSQL Engine & Dual-Dialect Compatibility", () => {
  it("converts SQLite parameterized queries with ? to PostgreSQL $1, $2 syntax", () => {
    const input = "SELECT id, username FROM users WHERE username = ? AND token = ?";
    const output = convertSqliteToPostgres(input);
    expect(output).toBe("SELECT id, username FROM users WHERE username = $1 AND token = $2");
  });

  it("safely ignores ? characters inside quoted string literals", () => {
    const input = "SELECT * FROM projects WHERE title = 'What is this?' AND user_id = ?";
    const output = convertSqliteToPostgres(input);
    expect(output).toBe("SELECT * FROM projects WHERE title = 'What is this?' AND user_id = $1");
  });

  it("converts SQLite unixepoch() and COLLATE NOCASE to PostgreSQL compatible SQL", () => {
    const input = "SELECT id, title FROM projects WHERE created_at > unixepoch() ORDER BY title COLLATE NOCASE ASC";
    const output = convertSqliteToPostgres(input);
    expect(output).toContain("EXTRACT(EPOCH FROM NOW())::BIGINT");
    expect(output).not.toContain("COLLATE NOCASE");
    expect(output).toContain("ORDER BY title  ASC");
  });

  it("verifies POSTGRES_TABLES_DDL contains all required tables, types, and indexes", () => {
    expect(POSTGRES_TABLES_DDL).toContain("CREATE TABLE IF NOT EXISTS users");
    expect(POSTGRES_TABLES_DDL).toContain("CREATE TABLE IF NOT EXISTS projects");
    expect(POSTGRES_TABLES_DDL).toContain("CREATE TABLE IF NOT EXISTS project_versions");
    expect(POSTGRES_TABLES_DDL).toContain("CREATE TABLE IF NOT EXISTS templates");
    expect(POSTGRES_TABLES_DDL).toContain("CREATE TABLE IF NOT EXISTS activity_logs");

    // Check indexes
    expect(POSTGRES_TABLES_DDL).toContain("idx_projects_user_id");
    expect(POSTGRES_TABLES_DDL).toContain("idx_projects_share_id");
    expect(POSTGRES_TABLES_DDL).toContain("idx_templates_downloads");
    expect(POSTGRES_TABLES_DDL).toContain("idx_project_versions_project_id");
    expect(POSTGRES_TABLES_DDL).toContain("idx_activity_logs_project");
  });

  it("parses connection URL from environment variables correctly", () => {
    const origUrl = process.env.DATABASE_URL;
    try {
      process.env.DATABASE_URL = "postgresql://myuser:mypassword@db.example.com:5432/mycustomdb";
      const resolved = getPostgresConnectionUrl();
      expect(resolved).toBe("postgresql://myuser:mypassword@db.example.com:5432/mycustomdb");
    } finally {
      if (origUrl !== undefined) {
        process.env.DATABASE_URL = origUrl;
      } else {
        delete process.env.DATABASE_URL;
      }
    }
  });

  it("reports active database engine and health check properly", () => {
    const engine = getDatabaseEngine();
    expect(["postgresql", "sqlite"]).toContain(engine);

    const integrity = checkDbIntegrity();
    expect(integrity.ok).toBe(true);
    expect(integrity.engine).toBeDefined();

    const stats = getDbStats();
    expect(stats.engine).toBe(engine);
    expect(stats.userCount).toBeGreaterThanOrEqual(1);
    expect(stats.projectCount).toBeGreaterThanOrEqual(0);
  });

  it("executes universal queryRows, queryOne, and execute seamlessly", async () => {
    const users = await queryRows("SELECT id, username FROM users LIMIT 5");
    expect(Array.isArray(users)).toBe(true);

    const oneUser = await queryOne<{ id: string; username: string }>("SELECT id, username FROM users LIMIT 1");
    if (oneUser) {
      expect(oneUser.id).toBeDefined();
      expect(oneUser.username).toBeDefined();
    }

    const execResult = await execute("SELECT 1");
    expect(execResult).toBeDefined();
  });

  it("exports database to clean PostgreSQL SQL script with ON CONFLICT upsert statements", () => {
    const pgSql = exportDatabaseToPgSql();
    expect(pgSql).toContain("-- DesignFlow PostgreSQL Database Dump");
    expect(pgSql).toContain("CREATE TABLE IF NOT EXISTS users");
    expect(pgSql).toContain("CREATE TABLE IF NOT EXISTS projects");
    expect(pgSql).toContain("ON CONFLICT (id) DO UPDATE");
  });

  it("exports and imports portable JSON backup with roundtrip integrity", () => {
    const dump = exportDatabaseToJson();
    expect(dump.version).toBe(1);
    expect(Array.isArray(dump.users)).toBe(true);
    expect(Array.isArray(dump.projects)).toBe(true);
    expect(Array.isArray(dump.templates)).toBe(true);

    const restoreResult = importDatabaseFromJson(dump);
    expect(restoreResult.success).toBe(true);
    expect(restoreResult.counts.users).toBe(dump.users.length);
    expect(restoreResult.counts.projects).toBe(dump.projects.length);
  });

  it("returns detailed database diagnostic status with engine and statistics", async () => {
    const status = await getDetailedDbStatus();
    expect(status.engine).toBeDefined();
    expect(["postgresql", "sqlite"]).toContain(status.engine);
    expect(typeof status.isPostgresActive).toBe("boolean");
    expect(typeof status.latencyMs).toBe("number");
    expect(status.stats.userCount).toBeGreaterThanOrEqual(1);
    expect(status.stats.projectCount).toBeGreaterThanOrEqual(0);
  });

  it("handles INSERT OR IGNORE and INSERT OR REPLACE in convertSqliteToPostgres", () => {
    const ignoreSql = convertSqliteToPostgres("INSERT OR IGNORE INTO users (id, username) VALUES (?, ?)");
    expect(ignoreSql).toContain("ON CONFLICT DO NOTHING");

    const replaceSql = convertSqliteToPostgres("INSERT OR REPLACE INTO projects (id, title) VALUES (?, ?)");
    expect(replaceSql).toContain("ON CONFLICT (id) DO NOTHING");
  });
});
