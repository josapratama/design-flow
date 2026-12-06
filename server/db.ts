import { Database } from "bun:sqlite";
import { mkdirSync, statSync, readdirSync, unlinkSync, existsSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import {
  getPostgresClient,
  convertSqliteToPostgres,
  initPostgresSchema,
  checkPostgresHealth,
  POSTGRES_TABLES_DDL,
} from "./pg";

// ── SQLite Local Instance (high-performance fallback & test engine) ─────────
const dbPath = process.env.DB_PATH || join(import.meta.dir, "designflow.db");
mkdirSync(dirname(dbPath), { recursive: true });
const sqliteDb = new Database(dbPath, { create: true });
sqliteDb.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 5000;
  PRAGMA foreign_keys = ON;
  PRAGMA cache_size = -16000;
  PRAGMA auto_vacuum = INCREMENTAL;
`);

// Base SQLite tables
sqliteDb.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    token TEXT UNIQUE NOT NULL,
    password_hash TEXT,
    last_login_at INTEGER,
    created_at INTEGER DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    title TEXT NOT NULL DEFAULT 'Untitled',
    data_json TEXT NOT NULL,
    share_id TEXT UNIQUE,
    thumbnail_url TEXT,
    share_password_hash TEXT,
    share_expires_at INTEGER,
    is_deleted INTEGER DEFAULT 0,
    deleted_at INTEGER,
    created_at INTEGER DEFAULT (unixepoch()),
    updated_at INTEGER DEFAULT (unixepoch()),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS project_versions (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL,
    version_num INTEGER NOT NULL,
    title TEXT NOT NULL,
    data_json TEXT NOT NULL,
    created_at INTEGER DEFAULT (unixepoch()),
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS templates (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'slide',
    description TEXT DEFAULT '',
    data_json TEXT NOT NULL,
    downloads INTEGER DEFAULT 0,
    created_at INTEGER DEFAULT (unixepoch()),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS activity_logs (
    id TEXT PRIMARY KEY,
    project_id TEXT,
    user_id TEXT,
    username TEXT,
    action TEXT NOT NULL,
    details TEXT,
    created_at INTEGER DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS project_comments (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL,
    slide_id TEXT NOT NULL,
    element_id TEXT,
    x REAL DEFAULT 100,
    y REAL DEFAULT 100,
    author TEXT NOT NULL,
    text TEXT NOT NULL,
    resolved INTEGER DEFAULT 0,
    replies_json TEXT DEFAULT '[]',
    created_at INTEGER DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS user_brand_kits (
    user_id TEXT PRIMARY KEY,
    kits_json TEXT NOT NULL,
    updated_at INTEGER DEFAULT (unixepoch())
  );
`);

// Safe column migrations for SQLite
try { sqliteDb.exec("ALTER TABLE users ADD COLUMN password_hash TEXT;"); } catch {}
try { sqliteDb.exec("ALTER TABLE users ADD COLUMN last_login_at INTEGER;"); } catch {}
try { sqliteDb.exec("ALTER TABLE project_comments ADD COLUMN replies_json TEXT DEFAULT '[]';"); } catch {}
try { sqliteDb.exec("ALTER TABLE projects ADD COLUMN is_deleted INTEGER DEFAULT 0;"); } catch {}
try { sqliteDb.exec("ALTER TABLE projects ADD COLUMN deleted_at INTEGER;"); } catch {}
try { sqliteDb.exec("ALTER TABLE projects ADD COLUMN thumbnail_url TEXT;"); } catch {}
try { sqliteDb.exec("ALTER TABLE projects ADD COLUMN share_password_hash TEXT;"); } catch {}
try { sqliteDb.exec("ALTER TABLE projects ADD COLUMN share_expires_at INTEGER;"); } catch {}
try { sqliteDb.exec("ALTER TABLE projects ADD COLUMN view_count INTEGER DEFAULT 0;"); } catch {}
try { sqliteDb.exec("ALTER TABLE projects ADD COLUMN last_viewed_at INTEGER;"); } catch {}

// Performance & Filtering Indexes in SQLite
sqliteDb.exec(`
  CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id, is_deleted);
  CREATE INDEX IF NOT EXISTS idx_projects_share_id ON projects(share_id);
  CREATE INDEX IF NOT EXISTS idx_templates_downloads ON templates(downloads DESC);
  CREATE INDEX IF NOT EXISTS idx_templates_category ON templates(category);
  CREATE INDEX IF NOT EXISTS idx_project_versions_project_id ON project_versions(project_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_activity_logs_project ON activity_logs(project_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_activity_logs_user ON activity_logs(user_id, created_at DESC);
`);

// ── PostgreSQL Automatic Initialization ─────────────────────────────────────
const pg = getPostgresClient();
let postgresOnline = false;

if (pg) {
  // Test connection asynchronously
  checkPostgresHealth().then(async (health) => {
    if (health.ok) {
      postgresOnline = true;
      const ok = await initPostgresSchema(pg);
      if (ok) {
        console.log("[Database] PostgreSQL connected and initialized successfully.");
        hydrateFromPostgres(pg).catch(() => {});
      }
    } else {
      console.warn(`[Database] PostgreSQL notice: ${health.message}. Operating in SQLite mode.`);
    }
  }).catch((err) => {
    console.warn("[Database] PostgreSQL connection warning:", err);
  });
}

/**
 * Hydrates local cache from PostgreSQL if PostgreSQL has records and local SQLite is empty.
 */
export async function hydrateFromPostgres(client: any): Promise<{ hydrated: boolean; counts: Record<string, number> }> {
  try {
    const counts = { users: 0, projects: 0, templates: 0, versions: 0 };
    const pgUsers = await client`SELECT * FROM users LIMIT 1000`;
    if (pgUsers.length > 0) {
      const localUsers = sqliteDb.prepare("SELECT COUNT(*) as c FROM users").get() as any;
      if (localUsers.c === 0 || pgUsers.length > localUsers.c) {
        const insU = sqliteDb.prepare("INSERT OR REPLACE INTO users (id, username, token, password_hash, last_login_at, created_at) VALUES (?, ?, ?, ?, ?, ?)");
        for (const u of pgUsers) {
          insU.run(u.id, u.username, u.token, u.password_hash ?? null, u.last_login_at ?? null, u.created_at);
          counts.users++;
        }
        const pgProjects = await client`SELECT * FROM projects LIMIT 5000`;
        const insP = sqliteDb.prepare(`
          INSERT OR REPLACE INTO projects (id, user_id, title, data_json, share_id, thumbnail_url, share_password_hash, share_expires_at, is_deleted, deleted_at, view_count, last_viewed_at, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        for (const p of pgProjects) {
          insP.run(p.id, p.user_id, p.title, p.data_json, p.share_id ?? null, p.thumbnail_url ?? null, p.share_password_hash ?? null, p.share_expires_at ?? null, p.is_deleted ?? 0, p.deleted_at ?? null, p.view_count ?? 0, p.last_viewed_at ?? null, p.created_at, p.updated_at);
          counts.projects++;
        }
        console.log(`[Database] Hydrated ${counts.projects} projects and ${counts.users} users from PostgreSQL.`);
        return { hydrated: true, counts };
      }
    }
    return { hydrated: false, counts };
  } catch (err) {
    return { hydrated: false, counts: {} };
  }
}

/**
 * Returns currently active database engine: "postgresql" or "sqlite".
 */
export function getDatabaseEngine(): "postgresql" | "sqlite" {
  return postgresOnline && pg ? "postgresql" : "sqlite";
}

/**
 * Returns true if PostgreSQL client is configured and online.
 */
export function isPostgresActive(): boolean {
  return postgresOnline && pg !== null;
}

// ── Universal Query Helpers (Async) ─────────────────────────────────────────

export async function queryRows<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  if (isPostgresActive() && pg) {
    const pgSql = convertSqliteToPostgres(sql);
    const rows = await pg.unsafe(pgSql, params);
    return Array.from(rows) as T[];
  }
  return sqliteDb.prepare(sql).all(...params) as T[];
}

export async function queryOne<T = any>(sql: string, params: any[] = []): Promise<T | null> {
  if (isPostgresActive() && pg) {
    const pgSql = convertSqliteToPostgres(sql);
    const rows = await pg.unsafe(pgSql, params);
    return (rows[0] as T) ?? null;
  }
  return (sqliteDb.prepare(sql).get(...params) as T) ?? null;
}

export async function execute(sql: string, params: any[] = []): Promise<{ changes: number }> {
  if (isPostgresActive() && pg) {
    const pgSql = convertSqliteToPostgres(sql);
    const res = await pg.unsafe(pgSql, params);
    return { changes: res.count ?? 0 };
  }
  const res = sqliteDb.prepare(sql).run(...params);
  return { changes: res.changes };
}

// ── db Proxy: Seamless drop-in compatibility with real-time PostgreSQL write-through ──
const origPrepare = sqliteDb.prepare.bind(sqliteDb);

function isMutationQuery(sql: string): boolean {
  const trimmed = sql.trim().toUpperCase();
  return (
    trimmed.startsWith("INSERT") ||
    trimmed.startsWith("UPDATE") ||
    trimmed.startsWith("DELETE") ||
    trimmed.startsWith("REPLACE")
  );
}

function prepareWithReplication(sql: string) {
  const stmt = origPrepare(sql);
  if (!isMutationQuery(sql)) {
    return stmt;
  }

  const origRun = stmt.run.bind(stmt);
  stmt.run = function (...params: any[]) {
    const result = origRun(...params);
    // Asynchronously replicate write to PostgreSQL if active
    if (isPostgresActive() && pg) {
      try {
        const pgSql = convertSqliteToPostgres(sql);
        const safeParams = params.map((p) => (p === undefined ? null : p));
        pg.unsafe(pgSql, safeParams).catch((err: any) => {
          if (!err.message?.includes("duplicate key")) {
            console.warn("[PostgreSQL Replication Notice]", err.message);
          }
        });
      } catch {}
    }
    return result;
  };

  return stmt;
}

export const db = Object.assign(sqliteDb, {
  prepare: prepareWithReplication,
  queryRows,
  queryOne,
  execute,
  getEngine: getDatabaseEngine,
  isPostgres: isPostgresActive,
});

export async function getDetailedDbStatus() {
  const engine = getDatabaseEngine();
  const isPg = isPostgresActive();
  let latencyMs = 0;

  if (isPg && pg) {
    const start = performance.now();
    try {
      await pg`SELECT 1`;
      latencyMs = Math.round(performance.now() - start);
    } catch {
      latencyMs = -1;
    }
  }

  const stats = getDbStats();
  return {
    engine,
    isPostgresActive: isPg,
    latencyMs,
    stats,
  };
}

// ── Operational Helpers ─────────────────────────────────────────────────────

export function checkpointDb() {
  try {
    sqliteDb.exec("PRAGMA wal_checkpoint(TRUNCATE);");
  } catch (e) {
    console.warn("WAL checkpoint notice:", e);
  }
}

export function checkDbIntegrity(): { ok: boolean; message: string; engine?: string } {
  const engine = getDatabaseEngine();
  if (engine === "postgresql") {
    return { ok: true, message: "Basis data PostgreSQL aktif dan terhubung", engine: "postgresql" };
  }
  try {
    const row = sqliteDb.prepare("PRAGMA quick_check;").get() as any;
    const result = row ? Object.values(row)[0] : "unknown";
    if (result === "ok") {
      return { ok: true, message: "Basis data sehat (quick_check: OK)", engine: "sqlite" };
    }
    return { ok: false, message: `Integritas basis data bermasalah: ${result}`, engine: "sqlite" };
  } catch (err: any) {
    return { ok: false, message: `Gagal memeriksa integritas: ${err.message}`, engine: "sqlite" };
  }
}

export function recordProjectView(shareId: string): { viewCount: number; lastViewedAt: number } | null {
  try {
    const now = Math.floor(Date.now() / 1000);
    sqliteDb.prepare(`
      UPDATE projects
      SET view_count = COALESCE(view_count, 0) + 1,
          last_viewed_at = ?
      WHERE share_id = ?
    `).run(now, shareId);

    if (isPostgresActive() && pg) {
      pg`UPDATE projects SET view_count = COALESCE(view_count, 0) + 1, last_viewed_at = ${now} WHERE share_id = ${shareId}`.catch(() => {});
    }

    const row = sqliteDb.prepare("SELECT view_count, last_viewed_at FROM projects WHERE share_id = ?").get(shareId) as any;
    return {
      viewCount: row?.view_count ?? 1,
      lastViewedAt: row?.last_viewed_at ?? now,
    };
  } catch (err) {
    console.warn("Failed to record project view:", err);
    return null;
  }
}

export function logActivity(
  projectId: string | null,
  userId: string | null,
  username: string | null,
  action: string,
  details?: string | null,
) {
  try {
    const id = genId("act");
    sqliteDb.prepare(`
      INSERT INTO activity_logs (id, project_id, user_id, username, action, details, created_at)
      VALUES (?, ?, ?, ?, ?, ?, unixepoch())
    `).run(id, projectId, userId, username, action, details ?? null);

    if (isPostgresActive() && pg) {
      const now = Math.floor(Date.now() / 1000);
      pg`INSERT INTO activity_logs (id, project_id, user_id, username, action, details, created_at)
         VALUES (${id}, ${projectId}, ${userId}, ${username}, ${action}, ${details ?? null}, ${now})`.catch(() => {});
    }
  } catch (err) {
    console.warn("Failed to log activity:", err);
  }
}

export function getProjectActivities(projectId: string, limit = 50) {
  try {
    return sqliteDb
      .prepare(
        "SELECT id, project_id, user_id, username, action, details, created_at FROM activity_logs WHERE project_id = ? ORDER BY created_at DESC, rowid DESC LIMIT ?",
      )
      .all(projectId, limit);
  } catch {
    return [];
  }
}

export function backupDatabase(): { filename: string; path: string; size: number } {
  mkdirSync("server/backups", { recursive: true });
  const filename = `designflow_backup_${Date.now()}.db`;
  const backupPath = `server/backups/${filename}`;
  sqliteDb.exec(`VACUUM INTO '${backupPath}';`);
  const stat = statSync(backupPath);
  return { filename, path: backupPath, size: stat.size };
}

export function listBackups(): { filename: string; size: number; createdAt: number }[] {
  try {
    mkdirSync("server/backups", { recursive: true });
    const files = readdirSync("server/backups").filter((f) => f.endsWith(".db") || f.endsWith(".json"));
    return files
      .map((filename) => {
        const stat = statSync(`server/backups/${filename}`);
        return {
          filename,
          size: stat.size,
          createdAt: Math.floor(stat.mtimeMs),
        };
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

export function pruneOldBackups(retentionDays = 7, minKeep = 3): { deletedCount: number; remainingCount: number } {
  try {
    const backups = listBackups();
    if (backups.length <= minKeep) {
      return { deletedCount: 0, remainingCount: backups.length };
    }

    const cutoff = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
    let deletedCount = 0;

    for (let i = minKeep; i < backups.length; i++) {
      const b = backups[i];
      if (b.createdAt < cutoff) {
        try {
          unlinkSync(`server/backups/${b.filename}`);
          deletedCount++;
        } catch {}
      }
    }

    const remaining = listBackups().length;
    return { deletedCount, remainingCount: remaining };
  } catch {
    return { deletedCount: 0, remainingCount: 0 };
  }
}

export function deleteBackupFile(filename: string): boolean {
  if (filename.includes("/") || filename.includes("\\") || filename.includes("..") || (!filename.endsWith(".db") && !filename.endsWith(".json"))) {
    throw new Error("Nama berkas backup tidak valid.");
  }
  const filePath = `server/backups/${filename}`;
  try {
    unlinkSync(filePath);
    return true;
  } catch (err: any) {
    if (err.code === "EBUSY" || err.code === "EPERM") {
      try {
        if (typeof (Bun as any).gc === "function") (Bun as any).gc(true);
        unlinkSync(filePath);
        return true;
      } catch {
        return false;
      }
    }
    throw err;
  }
}

export function restoreDatabaseFromBackup(filename: string): { ok: boolean; message: string; backupFilename: string } {
  if (!/^[a-zA-Z0-9._-]+$/.test(filename) || filename.includes("..") || !filename.endsWith(".db")) {
    throw new Error("Nama berkas cadangan tidak valid.");
  }
  const backupPath = `server/backups/${filename}`;
  if (!existsSync(backupPath)) {
    throw new Error("Berkas cadangan tidak ditemukan.");
  }

  // 1. Verify integrity of the backup file first
  const testDb = new Database(backupPath, { readonly: true });
  let backupTables = new Set<string>();
  try {
    const checkRow = testDb.prepare("PRAGMA quick_check;").get() as any;
    const checkResult = checkRow ? Object.values(checkRow)[0] : "unknown";
    if (checkResult !== "ok") {
      throw new Error(`Berkas cadangan rusak (quick_check: ${checkResult})`);
    }
    const tableRows = testDb
      .prepare("SELECT name FROM sqlite_master WHERE type = 'table'")
      .all() as { name: string }[];
    backupTables = new Set(tableRows.map((r) => r.name));
  } finally {
    testDb.close();
  }

  // 2. Perform safe atomic restore using ATTACH DATABASE inside SQLite
  const escapedPath = backupPath.replace(/'/g, "''");
  sqliteDb.exec(`PRAGMA foreign_keys = OFF; ATTACH DATABASE '${escapedPath}' AS source_backup;`);
  try {
    sqliteDb.exec(`
      BEGIN IMMEDIATE;
      DELETE FROM activity_logs;
      INSERT INTO activity_logs SELECT * FROM source_backup.activity_logs;
      DELETE FROM project_versions;
      INSERT INTO project_versions SELECT * FROM source_backup.project_versions;
      DELETE FROM templates;
      INSERT INTO templates SELECT * FROM source_backup.templates;
      DELETE FROM projects;
      INSERT INTO projects SELECT * FROM source_backup.projects;
      DELETE FROM users;
      INSERT INTO users SELECT * FROM source_backup.users;
    `);
    if (backupTables.has("project_comments")) {
      sqliteDb.exec(`
        DELETE FROM project_comments;
        INSERT INTO project_comments SELECT * FROM source_backup.project_comments;
      `);
    }
    if (backupTables.has("user_brand_kits")) {
      sqliteDb.exec(`
        DELETE FROM user_brand_kits;
        INSERT INTO user_brand_kits SELECT * FROM source_backup.user_brand_kits;
      `);
    }
    sqliteDb.exec("COMMIT;");
  } catch (err) {
    try {
      sqliteDb.exec("ROLLBACK;");
    } catch {}
    throw err;
  } finally {
    try {
      sqliteDb.exec("PRAGMA foreign_keys = ON;");
    } catch {}
    try {
      sqliteDb.exec("DETACH DATABASE source_backup;");
    } catch {}
  }

  checkpointDb();

  return {
    ok: true,
    message: `Basis data berhasil dipulihkan secara aman dari ${filename}`,
    backupFilename: filename,
  };
}

export function getDbStats() {
  try {
    const userCount = (sqliteDb.prepare("SELECT COUNT(*) as c FROM users").get() as any)?.c ?? 0;
    const projectCount = (sqliteDb.prepare("SELECT COUNT(*) as c FROM projects WHERE is_deleted = 0").get() as any)?.c ?? 0;
    const trashCount = (sqliteDb.prepare("SELECT COUNT(*) as c FROM projects WHERE is_deleted = 1").get() as any)?.c ?? 0;
    const templateCount = (sqliteDb.prepare("SELECT COUNT(*) as c FROM templates").get() as any)?.c ?? 0;
    const versionCount = (sqliteDb.prepare("SELECT COUNT(*) as c FROM project_versions").get() as any)?.c ?? 0;
    const activityCount = (sqliteDb.prepare("SELECT COUNT(*) as c FROM activity_logs").get() as any)?.c ?? 0;
    return {
      userCount,
      projectCount,
      trashCount,
      templateCount,
      versionCount,
      activityCount,
      engine: getDatabaseEngine(),
    };
  } catch {
    return {
      userCount: 0,
      projectCount: 0,
      trashCount: 0,
      templateCount: 0,
      versionCount: 0,
      activityCount: 0,
      engine: getDatabaseEngine(),
    };
  }
}

export function vacuumIncremental(pages = 100): number {
  try {
    sqliteDb.exec(`PRAGMA incremental_vacuum(${pages});`);
    return pages;
  } catch (err) {
    console.warn("Incremental vacuum notice:", err);
    return 0;
  }
}

export function pruneOldActivityLogs(retentionDays = 60): { deletedCount: number } {
  try {
    const cutoff = Math.floor(Date.now() / 1000) - retentionDays * 24 * 60 * 60;
    const res = sqliteDb.prepare("DELETE FROM activity_logs WHERE created_at < ?").run(cutoff);
    if (isPostgresActive() && pg) {
      pg`DELETE FROM activity_logs WHERE created_at < ${cutoff}`.catch(() => {});
    }
    return { deletedCount: res.changes };
  } catch (err) {
    console.warn("Failed to prune old activity logs:", err);
    return { deletedCount: 0 };
  }
}

export function genId(prefix: string): string {
  const bytes = new Uint8Array(9);
  crypto.getRandomValues(bytes);
  const rand = Buffer.from(bytes)
    .toString("base64url")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 10);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

// ── Export / Import Utilities (JSON & PostgreSQL SQL Dumps) ──────────────────

export interface DatabaseDump {
  version: number;
  exportedAt: string;
  users: any[];
  projects: any[];
  project_versions: any[];
  templates: any[];
  activity_logs: any[];
}

export function exportDatabaseToJson(): DatabaseDump {
  const users = sqliteDb.prepare("SELECT * FROM users").all();
  const projects = sqliteDb.prepare("SELECT * FROM projects").all();
  const project_versions = sqliteDb.prepare("SELECT * FROM project_versions").all();
  const templates = sqliteDb.prepare("SELECT * FROM templates").all();
  const activity_logs = sqliteDb.prepare("SELECT * FROM activity_logs").all();

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    users,
    projects,
    project_versions,
    templates,
    activity_logs,
  };
}

export function importDatabaseFromJson(dump: DatabaseDump): { success: boolean; counts: Record<string, number> } {
  if (!dump || dump.version !== 1) {
    throw new Error("Format cadangan JSON tidak valid atau versi tidak didukung.");
  }

  const counts: Record<string, number> = {
    users: 0,
    projects: 0,
    project_versions: 0,
    templates: 0,
    activity_logs: 0,
  };

  const insertUser = sqliteDb.prepare(`
    INSERT OR REPLACE INTO users (id, username, token, password_hash, last_login_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  for (const u of dump.users || []) {
    insertUser.run(u.id, u.username, u.token, u.password_hash ?? null, u.last_login_at ?? null, u.created_at);
    counts.users++;
  }

  const insertProject = sqliteDb.prepare(`
    INSERT OR REPLACE INTO projects (id, user_id, title, data_json, share_id, thumbnail_url, share_password_hash, share_expires_at, is_deleted, deleted_at, view_count, last_viewed_at, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const p of dump.projects || []) {
    insertProject.run(
      p.id, p.user_id, p.title, p.data_json, p.share_id ?? null, p.thumbnail_url ?? null,
      p.share_password_hash ?? null, p.share_expires_at ?? null, p.is_deleted ?? 0, p.deleted_at ?? null,
      p.view_count ?? 0, p.last_viewed_at ?? null, p.created_at, p.updated_at
    );
    counts.projects++;
  }

  const insertVersion = sqliteDb.prepare(`
    INSERT OR REPLACE INTO project_versions (id, project_id, version_num, title, data_json, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  for (const v of dump.project_versions || []) {
    insertVersion.run(v.id, v.project_id, v.version_num, v.title, v.data_json, v.created_at);
    counts.project_versions++;
  }

  const insertTemplate = sqliteDb.prepare(`
    INSERT OR REPLACE INTO templates (id, user_id, name, category, description, data_json, downloads, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const t of dump.templates || []) {
    insertTemplate.run(t.id, t.user_id, t.name, t.category ?? "slide", t.description ?? "", t.data_json, t.downloads ?? 0, t.created_at);
    counts.templates++;
  }

  const insertLog = sqliteDb.prepare(`
    INSERT OR REPLACE INTO activity_logs (id, project_id, user_id, username, action, details, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  for (const a of dump.activity_logs || []) {
    insertLog.run(a.id, a.project_id ?? null, a.user_id ?? null, a.username ?? null, a.action, a.details ?? null, a.created_at);
    counts.activity_logs++;
  }

  checkpointDb();
  return { success: true, counts };
}

/**
 * Generates ready-to-run PostgreSQL SQL script from existing SQLite records.
 * Can be piped directly to `psql -d <db>` or pasted into Supabase / Neon SQL Editor.
 */
export function exportDatabaseToPgSql(): string {
  const dump = exportDatabaseToJson();
  let sql = `-- DesignFlow PostgreSQL Database Dump\n-- Generated: ${dump.exportedAt}\n\n`;
  sql += POSTGRES_TABLES_DDL + "\n\n";

  function escapeSql(val: any): string {
    if (val === null || val === undefined) return "NULL";
    if (typeof val === "number") return String(val);
    if (typeof val === "boolean") return val ? "TRUE" : "FALSE";
    return `'${String(val).replace(/'/g, "''")}'`;
  }

  // Users
  for (const u of dump.users) {
    sql += `INSERT INTO users (id, username, token, password_hash, last_login_at, created_at) VALUES (${escapeSql(u.id)}, ${escapeSql(u.username)}, ${escapeSql(u.token)}, ${escapeSql(u.password_hash)}, ${escapeSql(u.last_login_at)}, ${escapeSql(u.created_at)}) ON CONFLICT (id) DO UPDATE SET token=EXCLUDED.token, password_hash=EXCLUDED.password_hash;\n`;
  }

  // Projects
  for (const p of dump.projects) {
    sql += `INSERT INTO projects (id, user_id, title, data_json, share_id, thumbnail_url, share_password_hash, share_expires_at, is_deleted, deleted_at, view_count, last_viewed_at, created_at, updated_at) VALUES (${escapeSql(p.id)}, ${escapeSql(p.user_id)}, ${escapeSql(p.title)}, ${escapeSql(p.data_json)}, ${escapeSql(p.share_id)}, ${escapeSql(p.thumbnail_url)}, ${escapeSql(p.share_password_hash)}, ${escapeSql(p.share_expires_at)}, ${escapeSql(p.is_deleted ?? 0)}, ${escapeSql(p.deleted_at)}, ${escapeSql(p.view_count ?? 0)}, ${escapeSql(p.last_viewed_at)}, ${escapeSql(p.created_at)}, ${escapeSql(p.updated_at)}) ON CONFLICT (id) DO UPDATE SET title=EXCLUDED.title, data_json=EXCLUDED.data_json, updated_at=EXCLUDED.updated_at;\n`;
  }

  // Versions
  for (const v of dump.project_versions) {
    sql += `INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at) VALUES (${escapeSql(v.id)}, ${escapeSql(v.project_id)}, ${escapeSql(v.version_num)}, ${escapeSql(v.title)}, ${escapeSql(v.data_json)}, ${escapeSql(v.created_at)}) ON CONFLICT (id) DO NOTHING;\n`;
  }

  // Templates
  for (const t of dump.templates) {
    sql += `INSERT INTO templates (id, user_id, name, category, description, data_json, downloads, created_at) VALUES (${escapeSql(t.id)}, ${escapeSql(t.user_id)}, ${escapeSql(t.name)}, ${escapeSql(t.category ?? "slide")}, ${escapeSql(t.description ?? "")}, ${escapeSql(t.data_json)}, ${escapeSql(t.downloads ?? 0)}, ${escapeSql(t.created_at)}) ON CONFLICT (id) DO UPDATE SET downloads=EXCLUDED.downloads;\n`;
  }

  // Activity Logs
  for (const a of dump.activity_logs) {
    sql += `INSERT INTO activity_logs (id, project_id, user_id, username, action, details, created_at) VALUES (${escapeSql(a.id)}, ${escapeSql(a.project_id)}, ${escapeSql(a.user_id)}, ${escapeSql(a.username)}, ${escapeSql(a.action)}, ${escapeSql(a.details)}, ${escapeSql(a.created_at)}) ON CONFLICT (id) DO NOTHING;\n`;
  }

  return sql;
}
