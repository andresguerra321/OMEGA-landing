import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.join(process.cwd(), 'dist');
const FORBIDDEN = '%VITE_SITE_URL%';

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(html|txt|xml|js|css|json)$/i.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const matches = [];
for (const file of walk(DIST_DIR)) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes(FORBIDDEN)) {
    matches.push(path.relative(DIST_DIR, file));
  }
}

if (matches.length > 0) {
  console.error(`[verify-dist] Error: se encontró "${FORBIDDEN}" sin resolver en: ${matches.join(', ')}`);
  process.exit(1);
}

console.log('[verify-dist] OK: 0 ocurrencias de %VITE_SITE_URL% en dist/');
