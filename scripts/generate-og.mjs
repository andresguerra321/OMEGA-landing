import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const SORA_600_WOFF2 = pathToFileURL(
  path.join(ROOT, 'node_modules/@fontsource/sora/files/sora-latin-600-normal.woff2'),
).href;
const SORA_400_WOFF2 = pathToFileURL(
  path.join(ROOT, 'node_modules/@fontsource/sora/files/sora-latin-400-normal.woff2'),
).href;

function resolveBrowserExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  return candidates.find((p) => fs.existsSync(p));
}

const executablePath = resolveBrowserExecutable();
const browser = await chromium.launch({
  ...(executablePath ? { executablePath } : {}),
  headless: true,
});

try {
  // 1. Portada social 1200x630 (public/og-cover.jpg)
  const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await ogPage.setContent(
    `<!doctype html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <style>
          @font-face {
            font-family: 'Sora';
            font-style: normal;
            font-weight: 400;
            src: url('${SORA_400_WOFF2}') format('woff2');
          }
          @font-face {
            font-family: 'Sora';
            font-style: normal;
            font-weight: 600;
            src: url('${SORA_600_WOFF2}') format('woff2');
          }
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            width: 1200px;
            height: 630px;
            background: #05070B;
            color: #F8FAFC;
            font-family: 'Sora', sans-serif;
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 64px 72px;
          }
          .eclipse-halo {
            position: absolute;
            top: -200px;
            right: -240px;
            width: 900px;
            height: 900px;
            border-radius: 50%;
            background: radial-gradient(circle at 68% 22%, rgba(47, 111, 237, 0.36) 0%, rgba(47, 111, 237, 0.1) 40%, rgba(5, 7, 11, 0) 70%);
          }
          .eclipse {
            position: absolute;
            top: -120px;
            right: -180px;
            width: 780px;
            height: 780px;
            border-radius: 50%;
            background: radial-gradient(circle at 68% 18%, rgba(47, 111, 237, 0.28) 0%, rgba(11, 16, 27, 0.96) 44%, #05070B 78%);
            box-shadow: 0 0 140px rgba(47, 111, 237, 0.34), inset -12px 10px 42px rgba(147, 197, 253, 0.32);
            border: 1.5px solid rgba(147, 197, 253, 0.5);
          }
          .brand {
            position: relative;
            z-index: 2;
            display: flex;
            align-items: center;
            gap: 14px;
            font-size: 20px;
            font-weight: 600;
            letter-spacing: 0.2em;
            color: #F8FAFC;
          }
          .headline {
            position: relative;
            z-index: 2;
            max-width: 720px;
            font-size: 76px;
            font-weight: 600;
            letter-spacing: -0.04em;
            line-height: 0.98;
            color: #F8FAFC;
          }
          .sub {
            position: relative;
            z-index: 2;
            margin-top: 24px;
            font-size: 24px;
            font-weight: 400;
            color: #94A3B8;
            max-width: 640px;
          }
        </style>
      </head>
      <body>
        <div class="eclipse-halo"></div>
        <div class="eclipse"></div>
        <div class="brand">OMEGA</div>
        <div>
          <h1 class="headline">Cada hallazgo,<br />con su prueba.</h1>
          <p class="sub">Analista de evidencia con citas exactas y sello digital.</p>
        </div>
      </body>
    </html>`,
    { waitUntil: 'networkidle' },
  );
  await ogPage.evaluate(() => document.fonts.ready);
  const ogOut = path.join(PUBLIC_DIR, 'og-cover.jpg');
  await ogPage.screenshot({ path: ogOut, type: 'jpeg', quality: 88 });
  const ogSize = fs.statSync(ogOut).size;
  console.log(`Generated ${ogOut} (${Math.round(ogSize / 1024)} KB)`);
  await ogPage.close();

  // 2. Favicons PNG desde public/favicon.svg
  const svgContent = fs.readFileSync(path.join(PUBLIC_DIR, 'favicon.svg'), 'utf8');
  for (const [size, filename] of [
    [32, 'favicon-32x32.png'],
    [180, 'apple-touch-icon.png'],
  ]) {
    const iconPage = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    await iconPage.setContent(
      `<!doctype html><html><body style="margin:0;background:transparent;display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;">${svgContent.replace(
        '<svg ',
        `<svg width="${size}" height="${size}" `,
      )}</body></html>`,
    );
    await iconPage.screenshot({ path: path.join(PUBLIC_DIR, filename), omitBackground: true });
    await iconPage.close();
  }
} finally {
  await browser.close();
}
