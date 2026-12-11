import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkStudio from './src/lib/remark-studio.mjs';

export default defineConfig({
  site: 'https://my-ia.it',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('/404') })],
  markdown: {
    // SmartyPants cambierebbe apostrofi e virgolette: il testo di lezioni e capitoli va pubblicato com'è.
    processor: unified({ smartypants: false, remarkPlugins: [remarkStudio] }),
    syntaxHighlight: false,
  },
});
