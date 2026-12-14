// Renders every public route to static HTML after the Vite build.
//
// The app is client-rendered, so a crawler that does not run JavaScript sees an
// empty root div. This visits each built route in a headless browser with
// reduced motion on, then writes the settled DOM back over the route's
// index.html. React replaces that markup on mount, so the page a visitor sees
// is unchanged.
//
// Run by the Pages workflow after `npm run build`. Not part of the build script
// so a local build without a browser installed still works.

import { createServer } from 'node:http';
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const base = (process.env.VITE_BASE ?? '/').replace(/\/$/, '');
const dist = path.resolve('dist');
const skipDirs = new Set(['assets', 'images', 'icons', 'media', 'models', 'env', 'te', 'admin']);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.glb': 'model/gltf-binary',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
};

// Routes that get a static render: every built route except the admin preview.
async function routeList() {
  const dirs = (await readdir(dist, { withFileTypes: true }))
    .filter((e) => e.isDirectory() && !skipDirs.has(e.name))
    .map((e) => e.name)
    .filter((name) => existsSync(path.join(dist, name, 'index.html')));
  const routes = ['/'];
  for (const name of dirs) routes.push(`/${name}/`);
  return routes;
}

function serveDist() {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://127.0.0.1');
      let rel = url.pathname;
      if (base && rel.startsWith(base)) rel = rel.slice(base.length);
      if (!rel || rel.endsWith('/')) rel += 'index.html';
      const file = path.join(dist, rel);
      if (!file.startsWith(dist)) throw new Error('outside dist');
      const info = await stat(file);
      if (info.isDirectory()) throw new Error('dir');
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain' });
      res.end('not found');
    }
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

const routes = await routeList();
const server = await serveDist();
const { port } = server.address();
const origin = `http://127.0.0.1:${port}`;
const prefix = `${origin}${base}`;
// The app builds its canonical link, og:url and modulepreload hrefs from
// window.location. During the capture that is this local server, so the snapshot
// would ship http://127.0.0.1:<port>/... to every visitor. Swap the public origin
// back in before writing the file.
const publicOrigin = (process.env.SITE_ORIGIN ?? 'https://samrudh2006.github.io').replace(/\/$/, '');

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
  serviceWorkers: 'block',
});
// The site's own motion switch, the same one a visitor sets from the header.
await context.addInitScript(() => {
  try {
    localStorage.setItem('annavaram-reduced-motion', 'true');
  } catch {}
});

const urls = [];
for (const route of routes) {
  urls.push({ route, lang: 'en', url: `${prefix}${route}` });
  urls.push({ route, lang: 'te', url: `${prefix}/te${route === '/' ? '/' : route}` });
}

let failed = 0;
for (const { route, lang, url } of urls) {
  const page = await context.newPage();
  // Only the site itself is fetched: no tiles, analytics or third-party calls
  // during the capture.
  await page.route('**/*', (r) => (r.request().url().startsWith(origin) ? r.continue() : r.abort()));
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForSelector('h1', { timeout: 15000 });
    await page.waitForFunction(() => document.querySelectorAll('h1, h2').length >= 2, { timeout: 15000 });
    // Let the first frame settle after the last lazy section mounts.
    await page.waitForTimeout(400);
    const captured = '<!doctype html>\n' + (await page.evaluate(() => document.documentElement.outerHTML));
    // Some URLs are already percent-encoded in the DOM, such as the WhatsApp share
    // link, so swap the encoded form of the origin as well.
    const html = captured
      // The hero preload is injected at runtime from public/hero-preload.js so
      // it matches the season and hour of the visit. A build-time copy would go
      // stale the moment the mood changed, so drop it from the snapshot.
      .replace(/\s*<link[^>]*data-hero-preload[^>]*>/g, '')
      .split(origin)
      .join(publicOrigin)
      .split(encodeURIComponent(origin))
      .join(encodeURIComponent(publicOrigin));
    const text = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
    if (text.length < 400) throw new Error(`only ${text.length} characters of body text`);
    const outDir = lang === 'te' ? path.join(dist, 'te', route.slice(1)) : path.join(dist, route.slice(1));
    await writeFile(path.join(outDir, 'index.html'), html, 'utf8');
    console.log(`[prerender] ${lang} ${route} -> ${text.length} chars`);
  } catch (err) {
    failed += 1;
    console.error(`[prerender] FAILED ${lang} ${route}: ${err.message}`);
  } finally {
    await page.close();
  }
}

await browser.close();
server.close();

if (failed) {
  console.error(`[prerender] ${failed} route(s) failed; refusing to publish a partial prerender`);
  process.exit(1);
}
console.log(`[prerender] ${urls.length} pages rendered`);
