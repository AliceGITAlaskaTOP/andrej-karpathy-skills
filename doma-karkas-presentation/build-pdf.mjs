// Renders presentation.html -> PDF (16:9 slides, one slide per page) via Playwright/Chromium.
// Usage: node build-pdf.mjs
import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const htmlUrl = pathToFileURL(path.join(dir, 'presentation.html')).href;
const outPath = path.join(dir, 'Интел-Групп-презентация.pdf');

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(htmlUrl, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: 'print' });
await page.pdf({
  path: outPath,
  width: '1280px',
  height: '720px',
  printBackground: true,
  preferCSSPageSize: true,
});
await browser.close();
console.log('PDF written:', outPath);
