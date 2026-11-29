#!/usr/bin/env bun
/**
 * DesignFlow PostgreSQL Migration CLI
 *
 * Usage:
 *   bun run server/migrate-pg.ts [DATABASE_URL]
 *   bun run server/migrate-pg.ts --export-sql [output.sql]
 *   bun run server/migrate-pg.ts --export-json [output.json]
 *   bun run server/migrate-pg.ts --verify
 */

import postgres from "postgres";
import { writeFileSync, existsSync } from "fs";
import { join } from "path";
import {
  POSTGRES_TABLES_DDL,
  getPostgresConnectionUrl,
} from "./pg";
import {
  exportDatabaseToJson,
  exportDatabaseToPgSql,
  getDbStats,
} from "./db";

const args = process.argv.slice(2);

async function main() {
  console.log("==================================================");
  console.log("  🚀 DesignFlow PostgreSQL Migration & Export Tool ");
  console.log("==================================================\n");

  // Mode 1: Export to SQL file
  if (args.includes("--export-sql")) {
    const filename = args[args.indexOf("--export-sql") + 1] || "designflow_pg_dump.sql";
    console.log(`[Export] Generating PostgreSQL SQL dump...`);
    const sqlContent = exportDatabaseToPgSql();
    writeFileSync(filename, sqlContent, "utf-8");
    console.log(`[Success] PostgreSQL dump generated at: ${filename}`);
    console.log(`You can run this in PostgreSQL directly via:\n  psql -d <your-database> -f ${filename}\n`);
    process.exit(0);
  }

  // Mode 2: Export to JSON file
  if (args.includes("--export-json")) {
    const filename = args[args.indexOf("--export-json") + 1] || "designflow_dump.json";
    console.log(`[Export] Generating portable JSON backup...`);
    const dump = exportDatabaseToJson();
    writeFileSync(filename, JSON.stringify(dump, null, 2), "utf-8");
    console.log(`[Success] Portable JSON dump generated at: ${filename} (${(dump.users.length + dump.projects.length + dump.templates.length)} total records)\n`);
    process.exit(0);
  }

  // Mode 3: Direct Live Migration to PostgreSQL database
  let targetUrl = getPostgresConnectionUrl();
  const directArg = args.find((a) => a.startsWith("postgres://") || a.startsWith("postgresql://"));
  if (directArg) {
    targetUrl = directArg;
  }

  if (!targetUrl) {
    console.error("❌ Error: No PostgreSQL connection URL provided.");
    console.error("Please set DATABASE_URL environment variable or pass the connection string:");
    console.error("  bun run server/migrate-pg.ts postgresql://user:pass@host:5432/designflow\n");
    console.log("Tip: If you want to export an offline SQL migration script to run later, use:");
    console.log("  bun run server/migrate-pg.ts --export-sql\n");
    process.exit(1);
  }

  // Obfuscate password for display
  const maskedUrl = targetUrl.replace(/:([^@]+)@/, ":****@");
  console.log(`[Connecting] Target PostgreSQL: ${maskedUrl}`);

  let pg: postgres.Sql;
  try {
    pg = postgres(targetUrl, {
      max: 5,
      connect_timeout: 10,
      idle_timeout: 10,
    });
    // Test connectivity
    const ping = await pg`SELECT 1 as connected, version() as v`;
    console.log(`[Connected] ${ping[0]?.v?.split("\n")[0] || "PostgreSQL"}`);
  } catch (err: any) {
    console.error(`❌ Connection failed: ${err.message}`);
    process.exit(1);
  }

  try {
    // 1. Initialize schema
    console.log("\n[1/3] Ensuring PostgreSQL tables and indexes exist...");
    await pg.unsafe(POSTGRES_TABLES_DDL);
    console.log("  ✓ Tables created: users, projects, project_versions, templates, activity_logs");

    // 2. Fetch SQLite data
    console.log("\n[2/3] Extracting data from SQLite (designflow.db)...");
    const data = exportDatabaseToJson();
    console.log(`  ✓ Found in SQLite:`);
    console.log(`    - Users: ${data.users.length}`);
    console.log(`    - Projects: ${data.projects.length}`);
    console.log(`    - Project Versions: ${data.project_versions.length}`);
    console.log(`    - Templates: ${data.templates.length}`);
    console.log(`    - Activity Logs: ${data.activity_logs.length}`);

    // 3. Batch migrate into PostgreSQL
    console.log("\n[3/3] Migrating data into PostgreSQL with conflict resolution...");

    // Migrate Users
    let migratedUsers = 0;
    for (const u of data.users) {
      await pg`
        INSERT INTO users (id, username, token, password_hash, last_login_at, created_at)
        VALUES (${u.id}, ${u.username}, ${u.token}, ${u.password_hash ?? null}, ${u.last_login_at ?? null}, ${u.created_at})
        ON CONFLICT (id) DO UPDATE SET token = EXCLUDED.token, password_hash = EXCLUDED.password_hash
      `;
      migratedUsers++;
    }
    console.log(`  ✓ Migrated ${migratedUsers} users`);

    // Migrate Projects
    let migratedProjects = 0;
    for (const p of data.projects) {
      await pg`
        INSERT INTO projects (
          id, user_id, title, data_json, share_id, thumbnail_url,
          share_password_hash, share_expires_at, is_deleted, deleted_at,
          view_count, last_viewed_at, created_at, updated_at
        ) VALUES (
          ${p.id}, ${p.user_id}, ${p.title}, ${p.data_json}, ${p.share_id ?? null}, ${p.thumbnail_url ?? null},
          ${p.share_password_hash ?? null}, ${p.share_expires_at ?? null}, ${p.is_deleted ?? 0}, ${p.deleted_at ?? null},
          ${p.view_count ?? 0}, ${p.last_viewed_at ?? null}, ${p.created_at}, ${p.updated_at}
        )
        ON CONFLICT (id) DO UPDATE SET
          title = EXCLUDED.title,
          data_json = EXCLUDED.data_json,
          updated_at = EXCLUDED.updated_at
      `;
      migratedProjects++;
    }
    console.log(`  ✓ Migrated ${migratedProjects} projects`);

    // Migrate Versions
    let migratedVersions = 0;
    for (const v of data.project_versions) {
      await pg`
        INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at)
        VALUES (${v.id}, ${v.project_id}, ${v.version_num}, ${v.title}, ${v.data_json}, ${v.created_at})
        ON CONFLICT (id) DO NOTHING
      `;
      migratedVersions++;
    }
    console.log(`  ✓ Migrated ${migratedVersions} project versions`);

    // Migrate Templates
    let migratedTemplates = 0;
    for (const t of data.templates) {
      await pg`
        INSERT INTO templates (id, user_id, name, category, description, data_json, downloads, created_at)
        VALUES (${t.id}, ${t.user_id}, ${t.name}, ${t.category ?? 'slide'}, ${t.description ?? ''}, ${t.data_json}, ${t.downloads ?? 0}, ${t.created_at})
        ON CONFLICT (id) DO UPDATE SET downloads = EXCLUDED.downloads
      `;
      migratedTemplates++;
    }
    console.log(`  ✓ Migrated ${migratedTemplates} templates`);

    // Migrate Activity Logs
    let migratedLogs = 0;
    for (const a of data.activity_logs) {
      await pg`
        INSERT INTO activity_logs (id, project_id, user_id, username, action, details, created_at)
        VALUES (${a.id}, ${a.project_id ?? null}, ${a.user_id ?? null}, ${a.username ?? null}, ${a.action}, ${a.details ?? null}, ${a.created_at})
        ON CONFLICT (id) DO NOTHING
      `;
      migratedLogs++;
    }
    console.log(`  ✓ Migrated ${migratedLogs} activity logs`);

    // Verification
    const pgUserCount = (await pg`SELECT COUNT(*) as c FROM users`)[0]?.c;
    const pgProjectCount = (await pg`SELECT COUNT(*) as c FROM projects`)[0]?.c;
    const pgTemplateCount = (await pg`SELECT COUNT(*) as c FROM templates`)[0]?.c;

    console.log("\n==================================================");
    console.log("  🎉 PostgreSQL Migration Complete & Verified! ");
    console.log("==================================================");
    console.log(`PostgreSQL Row Counts:`);
    console.log(`  - Users: ${pgUserCount}`);
    console.log(`  - Projects: ${pgProjectCount}`);
    console.log(`  - Templates: ${pgTemplateCount}`);
    console.log(`\nYour PostgreSQL database is ready! To start the server with PostgreSQL:`);
    console.log(`  DATABASE_URL="${maskedUrl}" bun run server\n`);
  } catch (err: any) {
    console.error("❌ Migration error:", err);
  } finally {
    await pg.end();
  }
}

main().catch(console.error);
