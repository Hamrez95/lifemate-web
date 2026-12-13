import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const localOrigin = 'https://mylifemate.ir';
const requiredPages = [
  'index.html', 'en.html', '404.html',
  'privacy.html', 'privacy-en.html', 'terms.html', 'terms-en.html',
];
const requiredFiles = [
  ...requiredPages,
  'robots.txt', 'sitemap.xml', '_headers', 'script.js', 'assets/media/lifemate-share-card.jpg',
];

function renderedFileExists(name) {
  const path = join(dist, name);
  return existsSync(path) && statSync(path).isFile() && statSync(path).size > 0;
}

const errors = requiredFiles
  .filter((name) => !renderedFileExists(name))
  .map((name) => `Missing build output: ${name}`);

for (const name of requiredPages.filter(renderedFileExists)) {
  const html = readFileSync(join(dist, name), 'utf8');
  const currentPage = new URL(name, localOrigin);
  const links = html.matchAll(/\b(?:href|src)=(["'])(.*?)\1/gi);

  for (const [, , target] of links) {
    if (/^(?:mailto:|tel:)|^https?:\/\/(?:[\w-]+\.)?linkedin\.com\/in\//i.test(target)) {
      errors.push(`${name}: visitor links must use project channels, not direct contact or individual profiles.`);
      continue;
    }
    const url = new URL(target, currentPage);
    if (url.origin !== localOrigin) continue;
    const dest = decodeURIComponent(url.pathname.slice(1)) || 'index.html';
    if (!renderedFileExists(dest)) {
      errors.push(`${name}: missing local target /${dest}`);
      continue;
    }
    if (url.hash && dest.endsWith('.html')) {
      const anchor = decodeURIComponent(url.hash.slice(1));
      const targetHtml = dest === name ? html : readFileSync(join(dist, dest), 'utf8');
      if (![...targetHtml.matchAll(/\bid=(["'])(.*?)\1/gi)].some(([, , id]) => id === anchor)) {
        errors.push(`${name}: missing anchor #${anchor} in ${dest}`);
      }
    }
  }
}

if (errors.length) {
  console.error([...new Set(errors)].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified ${requiredPages.length} HTML pages, internal links and anchors, metadata, and visitor contact boundaries.`);
}
