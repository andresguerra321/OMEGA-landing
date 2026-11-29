import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');

function readEnvSiteUrl() {
  if (process.env.VITE_SITE_URL) return process.env.VITE_SITE_URL.trim();
  const envPath = path.join(ROOT, '.env');
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^\s*VITE_SITE_URL\s*=\s*(.+)\s*$/m);
    if (match?.[1]) return match[1].trim().replace(/^['"]|['"]$/g, '');
  }
  return '';
}

const isProduction = process.env.NODE_ENV === 'production';
const rawSiteUrl = readEnvSiteUrl().replace(/\/+$/, '');

if (isProduction && (!rawSiteUrl || !rawSiteUrl.startsWith('https://'))) {
  console.error(
    '[seo] Error: en NODE_ENV=production debes definir VITE_SITE_URL empezando por https:// (ej. VITE_SITE_URL=https://tu-dominio.com).',
  );
  process.exit(1);
}

const baseUrl = rawSiteUrl || 'http://localhost:4175';
const lastmod = new Date().toISOString().slice(0, 10);

const robotsTxt = [
  'User-agent: *',
  'Allow: /',
  `Sitemap: ${baseUrl}/sitemap.xml`,
  '',
].join('\n');

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  '  <url>',
  `    <loc>${baseUrl}/</loc>`,
  `    <lastmod>${lastmod}</lastmod>`,
  '    <changefreq>weekly</changefreq>',
  '    <priority>1.0</priority>',
  '  </url>',
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`Generated public/robots.txt and public/sitemap.xml (base: ${baseUrl})`);
