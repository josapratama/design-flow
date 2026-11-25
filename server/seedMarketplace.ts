import { db } from './db';
import { MARKETPLACE_TEMPLATES_50 } from '../src/templates/marketplaceTemplates50';

export function seedMarketplace() {
  // Ensure system user exists
  const systemUser = db.prepare("SELECT id FROM users WHERE id = 'user_marketplace_official'").get();
  if (!systemUser) {
    db.prepare(`
      INSERT INTO users (id, username, token)
      VALUES ('user_marketplace_official', 'DesignFlow Community', 'tok_system_marketplace')
    `).run();
  }

  const insertStmt = db.prepare(`
    INSERT OR REPLACE INTO templates (id, user_id, name, category, description, data_json, downloads)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const tx = db.transaction((items) => {
    for (const item of items) {
      insertStmt.run(
        item.id,
        'user_marketplace_official',
        item.name,
        item.category,
        item.description,
        JSON.stringify({
          id: item.id,
          name: item.name,
          category: item.category,
          description: item.description,
          author: item.author,
          downloads: item.downloads,
          slides: item.slides,
          mode: item.category,
        }),
        item.downloads ?? 100
      );
    }
  });

  tx(MARKETPLACE_TEMPLATES_50);
  console.log(`Seeded ${MARKETPLACE_TEMPLATES_50.length} Marketplace templates into designflow.db!`);
}

// Auto-run if executed directly
if (import.meta.main) {
  seedMarketplace();
}
