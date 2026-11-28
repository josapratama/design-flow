import { Database } from "bun:sqlite";
import { mkdirSync, statSync, readdirSync, unlinkSync, existsSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";

const db = new Database(join(import.meta.dir, "designflow.db"), { create: true });
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 5000;
  PRAGMA foreign_keys = ON;
  PRAGMA cache_size = -16000;
  PRAGMA auto_vacuum = INCREMENTAL;
`);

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

  CREATE TABLE IF NOT EXISTS activity_logs (
    id TEXT PRIMARY KEY,
    project_id TEXT,
    user_id TEXT,
    username TEXT,
    action TEXT NOT NULL,
    details TEXT,
    created_at INTEGER DEFAULT (unixepoch())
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
try {
  db.exec("ALTER TABLE projects ADD COLUMN view_count INTEGER DEFAULT 0;");
} catch {}
try {
  db.exec("ALTER TABLE projects ADD COLUMN last_viewed_at INTEGER;");
} catch {}

// Performance & Filtering Indexes
db.exec(`
  CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id, is_deleted);
  CREATE INDEX IF NOT EXISTS idx_projects_share_id ON projects(share_id);
  CREATE INDEX IF NOT EXISTS idx_templates_downloads ON templates(downloads DESC);
  CREATE INDEX IF NOT EXISTS idx_templates_category ON templates(category);
  CREATE INDEX IF NOT EXISTS idx_project_versions_project_id ON project_versions(project_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_activity_logs_project ON activity_logs(project_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_activity_logs_user ON activity_logs(user_id, created_at DESC);
`);

export function checkpointDb() {
  try {
    db.exec("PRAGMA wal_checkpoint(TRUNCATE);");
  } catch (e) {
    console.warn("WAL checkpoint notice:", e);
  }
}

export function checkDbIntegrity(): { ok: boolean; message: string } {
  try {
    const row = db.prepare("PRAGMA quick_check;").get() as any;
    const result = row ? Object.values(row)[0] : "unknown";
    if (result === "ok") {
      return { ok: true, message: "Basis data sehat (quick_check: OK)" };
    }
    return { ok: false, message: `Integritas basis data bermasalah: ${result}` };
  } catch (err: any) {
    return { ok: false, message: `Gagal memeriksa integritas: ${err.message}` };
  }
}

export function recordProjectView(shareId: string): { viewCount: number; lastViewedAt: number } | null {
  try {
    const now = Math.floor(Date.now() / 1000);
    db.prepare(`
      UPDATE projects
      SET view_count = COALESCE(view_count, 0) + 1,
          last_viewed_at = ?
      WHERE share_id = ?
    `).run(now, shareId);

    const row = db.prepare("SELECT view_count, last_viewed_at FROM projects WHERE share_id = ?").get(shareId) as any;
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
    db.prepare(`
      INSERT INTO activity_logs (id, project_id, user_id, username, action, details, created_at)
      VALUES (?, ?, ?, ?, ?, ?, unixepoch())
    `).run(id, projectId, userId, username, action, details ?? null);
  } catch (err) {
    console.warn("Failed to log activity:", err);
  }
}

export function getProjectActivities(projectId: string, limit = 50) {
  try {
    return db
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

export function pruneOldBackups(retentionDays = 7, minKeep = 3): { deletedCount: number; remainingCount: number } {
  try {
    const backups = listBackups(); // already sorted newest first
    if (backups.length <= minKeep) {
      return { deletedCount: 0, remainingCount: backups.length };
    }

    const cutoff = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
    let deletedCount = 0;

    // Preserve the first minKeep backups, check the rest against cutoff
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
  if (filename.includes("/") || filename.includes("\\") || filename.includes("..") || !filename.endsWith(".db")) {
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
  if (filename.includes("/") || filename.includes("\\") || filename.includes("..") || !filename.endsWith(".db")) {
    throw new Error("Nama berkas cadangan tidak valid.");
  }
  const backupPath = `server/backups/${filename}`;
  if (!existsSync(backupPath)) {
    throw new Error("Berkas cadangan tidak ditemukan.");
  }

  // 1. Verify integrity of the backup file first
  const testDb = new Database(backupPath, { readonly: true });
  try {
    const checkRow = testDb.prepare("PRAGMA quick_check;").get() as any;
    const checkResult = checkRow ? Object.values(checkRow)[0] : "unknown";
    if (checkResult !== "ok") {
      throw new Error(`Berkas cadangan rusak (quick_check: ${checkResult})`);
    }
  } finally {
    testDb.close();
  }

  // 2. Perform safe restore using ATTACH DATABASE inside SQLite
  // This avoids any Windows file lock issues (EBUSY) because SQLite handles the copy internally!
  db.exec(`
    ATTACH DATABASE '${backupPath}' AS source_backup;
    PRAGMA foreign_keys = OFF;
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
    PRAGMA foreign_keys = ON;
    DETACH DATABASE source_backup;
  `);

  checkpointDb();

  return {
    ok: true,
    message: `Basis data berhasil dipulihkan secara aman dari ${filename}`,
    backupFilename: filename,
  };
}

export function getDbStats() {
  try {
    const userCount = (db.prepare("SELECT COUNT(*) as c FROM users").get() as any)?.c ?? 0;
    const projectCount = (db.prepare("SELECT COUNT(*) as c FROM projects WHERE is_deleted = 0").get() as any)?.c ?? 0;
    const trashCount = (db.prepare("SELECT COUNT(*) as c FROM projects WHERE is_deleted = 1").get() as any)?.c ?? 0;
    const templateCount = (db.prepare("SELECT COUNT(*) as c FROM templates").get() as any)?.c ?? 0;
    const versionCount = (db.prepare("SELECT COUNT(*) as c FROM project_versions").get() as any)?.c ?? 0;
    const activityCount = (db.prepare("SELECT COUNT(*) as c FROM activity_logs").get() as any)?.c ?? 0;
    return { userCount, projectCount, trashCount, templateCount, versionCount, activityCount };
  } catch {
    return { userCount: 0, projectCount: 0, trashCount: 0, templateCount: 0, versionCount: 0, activityCount: 0 };
  }
}

export function vacuumIncremental(pages = 100): number {
  try {
    db.exec(`PRAGMA incremental_vacuum(${pages});`);
    return pages;
  } catch (err) {
    console.warn("Incremental vacuum notice:", err);
    return 0;
  }
}

export function pruneOldActivityLogs(retentionDays = 60): { deletedCount: number } {
  try {
    const cutoff = Math.floor(Date.now() / 1000) - retentionDays * 24 * 60 * 60;
    const res = db.prepare("DELETE FROM activity_logs WHERE created_at < ?").run(cutoff);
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

export { db };
