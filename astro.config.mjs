import { defineConfig } from 'astro/config';

// Sin @astrojs/sitemap a propósito: el sitio vive en el subdirectorio de GitHub
// Pages y se indexa recién cuando tenga dominio propio (ver brief, punto 2).
export default defineConfig({
  site: 'https://uxlevelcl-coder.github.io',
  base: '/lartol-web',
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
