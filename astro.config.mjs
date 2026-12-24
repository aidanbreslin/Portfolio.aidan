import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.mjs';

export default defineConfig({
  site: SITE.url,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Le CSS est court : on l'inclut dans la page pour éviter une requête bloquante.
  build: { inlineStylesheets: 'always' },
});
