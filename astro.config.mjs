import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Las versiones en/de de los artículos aún no están traducidas: muestran el
// texto en español y apuntan con canonical a la versión /articles/<slug>/.
// No se incluyen en el sitemap para no ofrecer contenido duplicado.
const untranslatedArticle = /^https:\/\/www\.juanhoyos\.tech\/(en|de)\/articles\/[^/]+\/$/;

export default defineConfig({
  site: 'https://www.juanhoyos.tech',
  integrations: [
    tailwind(),
    mdx(),
    sitemap({
      filter: (page) => !untranslatedArticle.test(page),
    }),
  ],
  i18n: {
    locales: ['es', 'en', 'de'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // Resaltado de código con tema dual: Shiki emite variables CSS
    // (--shiki-light / --shiki-dark) y global.css elige según html.light.
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      defaultColor: false,
      wrap: false,
    },
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
