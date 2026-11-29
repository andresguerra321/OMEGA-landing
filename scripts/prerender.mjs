import { chromium } from 'playwright-core';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const INDEX_PATH = path.join(DIST_DIR, 'index.html');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const safePath = urlPath === '/' ? '/index.html' : urlPath;
      const filePath = path.join(DIST_DIR, safePath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function launchBrowserWithFallback() {
  const customPath = process.env.CHROME_PATH;
  const launchOpts = {
    ...(customPath && fs.existsSync(customPath) ? { executablePath: customPath } : {}),
    headless: true,
  };

  try {
    return await chromium.launch(launchOpts);
  } catch {
    console.warn('[prerender] No se encontró navegador local; intentando instalar Chromium de playwright-core...');
    try {
      execSync('npx playwright install chromium', { stdio: 'inherit' });
      return await chromium.launch({ headless: true });
    } catch (installErr) {
      console.warn(
        `[prerender] Aviso: no se pudo iniciar ni instalar Chromium (${installErr?.message || installErr}). Se conserva dist/index.html sin prerender.`,
      );
      return null;
    }
  }
}

const browser = await launchBrowserWithFallback();
if (!browser) {
  process.exit(0);
}

const { server, port } = await startStaticServer();

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
  await page.waitForSelector('h1');

  const audit = await page.evaluate(() => {
    const rootEl = document.getElementById('root');
    const h1Count = document.querySelectorAll('h1').length;
    const h2Count = document.querySelectorAll('h2').length;
    const hasHeader = Boolean(document.querySelector('header'));
    const hasNav = Boolean(document.querySelector('nav'));
    const hasMain = Boolean(document.querySelector('main'));
    const hasFooter = Boolean(document.querySelector('footer'));
    return {
      html: rootEl ? rootEl.innerHTML : '',
      h1Count,
      h2Count,
      landmarks: { hasHeader, hasNav, hasMain, hasFooter },
    };
  });

  if (!audit.html || audit.h1Count !== 1) {
    throw new Error(`Prerender validation failed: h1Count=${audit.h1Count}`);
  }

  const distHtml = fs.readFileSync(INDEX_PATH, 'utf8');
  const updatedHtml = distHtml.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerendered="true">${audit.html}</div>`,
  );
  fs.writeFileSync(INDEX_PATH, updatedHtml, 'utf8');

  console.log(
    `Prerendered dist/index.html: h1=${audit.h1Count}, h2=${audit.h2Count}, landmarks=${JSON.stringify(
      audit.landmarks,
    )}`,
  );
} finally {
  await browser.close();
  server.close();
}
