import { Database } from "bun:sqlite";
import { mkdirSync, statSync, readdirSync } from "fs";

const db = new Database("server/designflow.db", { create: true });
db.exec("PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;");

// Base tables
db.exec(`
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
`);

// Safe column migrations for existing databases
try {
  db.exec("ALTER TABLE users ADD COLUMN password_hash TEXT;");
} catch {}
try {
  db.exec("ALTER TABLE users ADD COLUMN last_login_at INTEGER;");
} catch {}
try {
  db.exec("ALTER TABLE projects ADD COLUMN is_deleted INTEGER DEFAULT 0;");
} catch {}
try {
  db.exec("ALTER TABLE projects ADD COLUMN deleted_at INTEGER;");
} catch {}
try {
  db.exec("ALTER TABLE projects ADD COLUMN thumbnail_url TEXT;");
} catch {}
try {
  db.exec("ALTER TABLE projects ADD COLUMN share_password_hash TEXT;");
} catch {}
try {
  db.exec("ALTER TABLE projects ADD COLUMN share_expires_at INTEGER;");
} catch {}

// Performance & Filtering Indexes
db.exec(`
  CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id, is_deleted);
  CREATE INDEX IF NOT EXISTS idx_projects_share_id ON projects(share_id);
  CREATE INDEX IF NOT EXISTS idx_templates_downloads ON templates(downloads DESC);
  CREATE INDEX IF NOT EXISTS idx_templates_category ON templates(category);
  CREATE INDEX IF NOT EXISTS idx_project_versions_project_id ON project_versions(project_id, created_at DESC);
`);

export function checkpointDb() {
  try {
    db.exec("PRAGMA wal_checkpoint(TRUNCATE);");
  } catch (e) {
    console.warn("WAL checkpoint notice:", e);
  }
}

export function backupDatabase(): { filename: string; path: string; size: number } {
  mkdirSync("server/backups", { recursive: true });
  const filename = `designflow_backup_${Date.now()}.db`;
  const backupPath = `server/backups/${filename}`;
  db.exec(`VACUUM INTO '${backupPath}';`);
  const stat = statSync(backupPath);
  return { filename, path: backupPath, size: stat.size };
}

export function listBackups(): { filename: string; size: number; createdAt: number }[] {
  try {
    mkdirSync("server/backups", { recursive: true });
    const files = readdirSync("server/backups").filter((f) => f.endsWith(".db"));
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

export function getDbStats() {
  try {
    const userCount = (db.prepare("SELECT COUNT(*) as c FROM users").get() as any)?.c ?? 0;
    const projectCount = (db.prepare("SELECT COUNT(*) as c FROM projects WHERE is_deleted = 0").get() as any)?.c ?? 0;
    const trashCount = (db.prepare("SELECT COUNT(*) as c FROM projects WHERE is_deleted = 1").get() as any)?.c ?? 0;
    const templateCount = (db.prepare("SELECT COUNT(*) as c FROM templates").get() as any)?.c ?? 0;
    const versionCount = (db.prepare("SELECT COUNT(*) as c FROM project_versions").get() as any)?.c ?? 0;
    return { userCount, projectCount, trashCount, templateCount, versionCount };
  } catch {
    return { userCount: 0, projectCount: 0, trashCount: 0, templateCount: 0, versionCount: 0 };
  }
}

export function genId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export { db };
