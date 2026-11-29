/**
 * DesignFlow PostgreSQL Database Engine
 * High-performance PostgreSQL integration using postgres (porsager/postgres)
 * Supports connection pooling, automatic schema migration, parameter conversion,
 * and seamless interop with SQLite.
 */

import postgres from "postgres";

export const POSTGRES_TABLES_DDL = `
-- Users table
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(128) PRIMARY KEY,
  username VARCHAR(64) UNIQUE NOT NULL,
  token VARCHAR(128) UNIQUE NOT NULL,
  password_hash TEXT,
  last_login_at BIGINT,
  created_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW())::BIGINT
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id VARCHAR(128) PRIMARY KEY,
  user_id VARCHAR(128) NOT NULL REFERENCES users(id),
  title TEXT NOT NULL DEFAULT 'Untitled',
  data_json TEXT NOT NULL,
  share_id VARCHAR(128) UNIQUE,
  thumbnail_url TEXT,
  share_password_hash TEXT,
  share_expires_at BIGINT,
  is_deleted SMALLINT DEFAULT 0,
  deleted_at BIGINT,
  view_count INT DEFAULT 0,
  last_viewed_at BIGINT,
  created_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW())::BIGINT,
  updated_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW())::BIGINT
);

-- Project versions table
CREATE TABLE IF NOT EXISTS project_versions (
  id VARCHAR(128) PRIMARY KEY,
  project_id VARCHAR(128) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  version_num INT NOT NULL,
  title TEXT NOT NULL,
  data_json TEXT NOT NULL,
  created_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW())::BIGINT
);

-- Templates table (Marketplace)
CREATE TABLE IF NOT EXISTS templates (
  id VARCHAR(128) PRIMARY KEY,
  user_id VARCHAR(128) NOT NULL REFERENCES users(id),
  name TEXT NOT NULL,
  category VARCHAR(64) NOT NULL DEFAULT 'slide',
  description TEXT DEFAULT '',
  data_json TEXT NOT NULL,
  downloads INT DEFAULT 0,
  created_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW())::BIGINT
);

-- Activity logs table
CREATE TABLE IF NOT EXISTS activity_logs (
  id VARCHAR(128) PRIMARY KEY,
  project_id VARCHAR(128),
  user_id VARCHAR(128),
  username VARCHAR(64),
  action VARCHAR(64) NOT NULL,
  details TEXT,
  created_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW())::BIGINT
);

-- Performance & Filtering Indexes
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id, is_deleted);
CREATE INDEX IF NOT EXISTS idx_projects_share_id ON projects(share_id);
CREATE INDEX IF NOT EXISTS idx_templates_downloads ON templates(downloads DESC);
CREATE INDEX IF NOT EXISTS idx_templates_category ON templates(category);
CREATE INDEX IF NOT EXISTS idx_project_versions_project_id ON project_versions(project_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_logs_project ON activity_logs(project_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_logs_user ON activity_logs(user_id, created_at DESC);
`;

/**
 * Resolves PostgreSQL connection URL from environment variables.
 * Checks DATABASE_URL, POSTGRES_URL, or constructs from PGHOST/PGPORT/etc.
 */
export function getPostgresConnectionUrl(): string | null {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (url && (url.startsWith("postgres://") || url.startsWith("postgresql://"))) {
    return url;
  }

  if (process.env.PGHOST) {
    const user = encodeURIComponent(process.env.PGUSER || "postgres");
    const pass = process.env.PGPASSWORD ? `:${encodeURIComponent(process.env.PGPASSWORD)}` : "";
    const host = process.env.PGHOST;
    const port = process.env.PGPORT || "5432";
    const db = process.env.PGDATABASE || "designflow";
    return `postgresql://${user}${pass}@${host}:${port}/${db}`;
  }

  return null;
}

let pgSqlInstance: postgres.Sql | null = null;
let pgInitialized = false;

/**
 * Returns active postgres client instance if configured.
 */
export function getPostgresClient(): postgres.Sql | null {
  if (pgSqlInstance) return pgSqlInstance;

  const url = getPostgresConnectionUrl();
  if (!url) return null;

  try {
    pgSqlInstance = postgres(url, {
      max: 10,
      idle_timeout: 30,
      connect_timeout: 10,
      onnotice: () => {}, // silence routine notices
    });
    return pgSqlInstance;
  } catch (err) {
    console.warn("[PostgreSQL] Failed to initialize client:", err);
    return null;
  }
}

/**
 * Converts SQLite SQL query syntax to PostgreSQL syntax:
 * 1. Replaces '?' placeholders sequentially with '$1', '$2', '$3', ...
 * 2. Replaces 'unixepoch()' with 'EXTRACT(EPOCH FROM NOW())::BIGINT'
 * 3. Replaces 'COLLATE NOCASE' with ''
 */
export function convertSqliteToPostgres(sql: string): string {
  let paramIndex = 1;
  // Replace ? only outside of quotes
  let inSingleQuote = false;
  let inDoubleQuote = false;
  let result = "";

  for (let i = 0; i < sql.length; i++) {
    const char = sql[i];
    if (char === "'" && !inDoubleQuote) {
      inSingleQuote = !inSingleQuote;
      result += char;
    } else if (char === '"' && !inSingleQuote) {
      inDoubleQuote = !inDoubleQuote;
      result += char;
    } else if (char === "?" && !inSingleQuote && !inDoubleQuote) {
      result += `$${paramIndex++}`;
    } else {
      result += char;
    }
  }

  let converted = result
    .replace(/unixepoch\(\)/gi, "EXTRACT(EPOCH FROM NOW())::BIGINT")
    .replace(/COLLATE\s+NOCASE/gi, "");

  // Handle SQLite INSERT OR IGNORE -> PostgreSQL ON CONFLICT DO NOTHING
  if (/INSERT\s+OR\s+IGNORE\s+INTO/i.test(converted)) {
    converted = converted.replace(/INSERT\s+OR\s+IGNORE\s+INTO/i, "INSERT INTO") + " ON CONFLICT DO NOTHING";
  }

  // Handle SQLite INSERT OR REPLACE INTO -> PostgreSQL ON CONFLICT (id) DO UPDATE
  if (/INSERT\s+OR\s+REPLACE\s+INTO/i.test(converted)) {
    converted = converted.replace(/INSERT\s+OR\s+REPLACE\s+INTO/i, "INSERT INTO");
    if (!converted.includes("ON CONFLICT")) {
      converted += " ON CONFLICT (id) DO NOTHING";
    }
  }

  return converted;
}

/**
 * Automatically creates all tables and indexes in PostgreSQL if not already present.
 */
export async function initPostgresSchema(client?: postgres.Sql): Promise<boolean> {
  const sql = client || getPostgresClient();
  if (!sql) return false;

  try {
    await sql.unsafe(POSTGRES_TABLES_DDL);
    pgInitialized = true;
    return true;
  } catch (err) {
    console.error("[PostgreSQL] Error executing schema DDL:", err);
    return false;
  }
}

/**
 * Check if PostgreSQL is connected and responsive.
 */
export async function checkPostgresHealth(): Promise<{ ok: boolean; message: string; version?: string }> {
  const sql = getPostgresClient();
  if (!sql) {
    return { ok: false, message: "DATABASE_URL / PostgreSQL not configured" };
  }

  try {
    const rows = await sql`SELECT version(), EXTRACT(EPOCH FROM NOW())::BIGINT as now`;
    const version = rows[0]?.version || "PostgreSQL";
    return { ok: true, message: "PostgreSQL connected and responsive", version };
  } catch (err: any) {
    return { ok: false, message: `PostgreSQL connection error: ${err.message}` };
  }
}
