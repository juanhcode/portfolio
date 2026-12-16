import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync } from 'node:fs';

// Un artículo en /en o /de sin traducción (src/content/articles/<lang>/<slug>.mdx)
// muestra el texto en español con canonical a /articles/<slug>/, así que no va al sitemap.
const translated = (lang) => {
  const dir = new URL(`./src/content/articles/${lang}/`, import.meta.url);
  return existsSync(dir) ? readdirSync(dir).map((f) => f.replace(/\.mdx?$/, '')) : [];
};
const translations = { en: translated('en'), de: translated('de') };
const articleUrl = /^https:\/\/www\.juanhoyos\.tech\/(en|de)\/articles\/([^/]+)\/$/;
const untranslatedArticle = (page) => {
  const m = page.match(articleUrl);
  return Boolean(m) && !translations[m[1]].includes(m[2]);
};

export default defineConfig({
  site: 'https://www.juanhoyos.tech',
  // Todas las páginas se sirven y se enlazan con barra final; CloudFront redirige (301)
  // la variante sin barra a esta.
  trailingSlash: 'always',
  integrations: [
    tailwind(),
    mdx(),
    sitemap({
      filter: (page) => !untranslatedArticle(page) && !page.endsWith('/404/'),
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
