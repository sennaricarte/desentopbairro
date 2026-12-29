import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { readdirSync, readFileSync } from 'node:fs';

// lastmod do sitemap a partir do campo `updated` do frontmatter de cada página.
// Páginas sem `updated` usam a data padrão do schema (2026-10-20), sem frescor inventado.
const DEFAULT_UPDATED = '2026-10-20';
const updatedBySlug = new Map();
for (const file of readdirSync('./src/content/paginas')) {
  if (!file.endsWith('.md')) continue;
  const text = readFileSync(`./src/content/paginas/${file}`, 'utf8');
  const m = text.match(/^updated:\s*(\d{4}-\d{2}-\d{2})/m);
  updatedBySlug.set(file.replace(/\.md$/, ''), m ? m[1] : DEFAULT_UPDATED);
}
const homeUpdated = [...updatedBySlug.values()].sort().at(-1) ?? DEFAULT_UPDATED;

export default defineConfig({
  site: 'https://desentopbairro.com.br',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  markdown: { processor: satteri({ features: { gfm: true, smartPunctuation: true } }) },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/desentupidora-registro-sp/'),
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/^\/|\/$/g, '');
        const updated = path === '' ? homeUpdated : updatedBySlug.get(path);
        if (updated) item.lastmod = updated;
        return item;
      },
    }),
  ],
});
