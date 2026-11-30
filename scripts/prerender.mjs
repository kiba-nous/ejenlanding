/**
 * Writes static HTML for each public route after `vite build`.
 *
 * The site is a client-rendered SPA, so the raw HTML used to be an empty
 * <div id="root">. Google renders JavaScript eventually; ChatGPT, Claude,
 * Perplexity and most other AI crawlers don't, so they saw nothing. This
 * renders every indexable route at build time with the right title,
 * description, canonical and structured data in the HTML itself.
 *
 * Output layout (Netlify serves /ebook from ebook.html):
 *   dist/index.html       homepage
 *   dist/<route>.html     other public routes
 *   dist/404.html         served with a real 404 status by _redirects
 *   dist/app-shell.html   empty, noindex shell for client-only routes
 */
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-ssr');

/** Indexable routes. Keep in sync with public/sitemap.xml. */
const ROUTES = ['/', '/konsultasi-peribadi', '/ebook', '/form', '/privacy-policy', '/terms-of-service'];

const { render } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender: ${label} not found in index.html`);
  return html.replace(pattern, replacement);
}

function setMeta(html, attr, key, content) {
  const pattern = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`);
  return replaceOnce(html, pattern, `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`, `${attr}=${key}`);
}

function applyHead(html, head) {
  let out = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeText(head.title)}</title>`, '<title>');
  // A noindex page has no canonical version to point at.
  const canonical = head.noindex ? '' : `<link rel="canonical" href="${head.canonical}" />`;
  out = replaceOnce(out, /<link rel="canonical" href="[^"]*"\s*\/?>/, canonical, 'canonical');
  out = setMeta(out, 'property', 'og:url', head.canonical);
  out = setMeta(out, 'property', 'og:title', head.title);
  out = setMeta(out, 'name', 'twitter:title', head.title);
  if (head.description) {
    out = setMeta(out, 'name', 'description', head.description);
    out = setMeta(out, 'property', 'og:description', head.description);
    out = setMeta(out, 'name', 'twitter:description', head.description);
  }
  if (head.noindex) out = setMeta(out, 'name', 'robots', 'noindex, nofollow');
  return out;
}

function renderPage(url) {
  const { html, head } = render(url);
  if (!head) throw new Error(`prerender: ${url} did not call usePageMeta`);
  return applyHead(template, head).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

for (const route of ROUTES) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  await writeFile(path.join(dist, file), renderPage(route));
  console.log(`prerendered ${route} -> dist/${file}`);
}

await writeFile(path.join(dist, '404.html'), renderPage('/__not-found__'));
console.log('prerendered 404 -> dist/404.html');

await writeFile(path.join(dist, 'app-shell.html'), setMeta(template, 'name', 'robots', 'noindex, nofollow'));
console.log('wrote client-only shell -> dist/app-shell.html');

await rm(serverDir, { recursive: true, force: true });
