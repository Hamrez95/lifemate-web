import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const entries = [
  'index.html', 'en.html', '404.html',
  'privacy.html', 'privacy-en.html', 'terms.html', 'terms-en.html',
];
// Legal pages still load the classic script by its root-relative URL.
const staticFiles = [
  'robots.txt', 'sitemap.xml', '_headers', 'script.js', 'assets/media/lifemate-share-card.jpg',
];

export default defineConfig({
  build: {
    rolldownOptions: {
      input: entries.map((name) => fileURLToPath(new URL(name, import.meta.url))),
    },
  },
  plugins: [{
    name: 'copy-public-site-metadata',
    generateBundle() {
      for (const fileName of staticFiles) {
        this.emitFile({
          type: 'asset',
          fileName,
          source: readFileSync(new URL(fileName, import.meta.url)),
        });
      }
    },
  }],
});
