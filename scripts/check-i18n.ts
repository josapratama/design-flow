import fs from 'fs';
import path from 'path';

const id = JSON.parse(fs.readFileSync('src/i18n/locales/id.json', 'utf8'));
const en = JSON.parse(fs.readFileSync('src/i18n/locales/en.json', 'utf8'));
const ja = JSON.parse(fs.readFileSync('src/i18n/locales/ja.json', 'utf8'));

function getNestedKeys(obj: any, prefix = ''): Set<string> {
  const keys: string[] = [];
  for (const k of Object.keys(obj)) {
    const val = obj[k];
    const full = prefix ? `${prefix}.${k}` : k;
    if (typeof val === 'object' && val !== null) {
      keys.push(...getNestedKeys(val, full));
    } else {
      keys.push(full);
    }
  }
  return new Set(keys);
}

const idKeys = getNestedKeys(id);
const enKeys = getNestedKeys(en);
const jaKeys = getNestedKeys(ja);

function walk(dir: string): string[] {
  const files: string[] = [];
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(tsx|ts|jsx|js)$/.test(f)) {
      files.push(full);
    }
  }
  return files;
}

const srcFiles = walk('src');
const usedKeys = new Set<string>();
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  // Match t("something") or t('something') where something contains a dot or is a valid i18n key
  const matches = content.matchAll(/\bt\(\s*['"]([a-zA-Z0-9_.-]+)['"]/g);
  for (const m of matches) {
    usedKeys.add(m[1]);
  }
}

const missingInId = [...usedKeys].filter((k) => !idKeys.has(k));
const missingInEn = [...usedKeys].filter((k) => !enKeys.has(k));
const missingInJa = [...usedKeys].filter((k) => !jaKeys.has(k));

console.log('Missing in ID:', JSON.stringify(missingInId, null, 2));
console.log('Missing in EN:', JSON.stringify(missingInEn, null, 2));
console.log('Missing in JA:', JSON.stringify(missingInJa, null, 2));
