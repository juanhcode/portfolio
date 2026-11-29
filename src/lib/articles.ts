import { getCollection, type CollectionEntry } from 'astro:content';
import { langCodes, type Lang } from '../i18n/config';

/**
 * Artículos multiidioma: la versión en español vive en src/content/articles/<slug>.mdx
 * y las traducciones en src/content/articles/<lang>/<slug>.mdx (mismo nombre de archivo).
 */
export type Article = CollectionEntry<'articles'>;

export function articleLang(article: Article): Lang {
  const prefix = article.slug.split('/')[0];
  return (langCodes as string[]).includes(prefix) && prefix !== 'es' ? (prefix as Lang) : 'es';
}

export function baseSlug(article: Article): string {
  return articleLang(article) === 'es' ? article.slug : article.slug.split('/').slice(1).join('/');
}

export interface LocalizedArticle {
  /** Entrada que se muestra (traducción si existe, si no la original en español). */
  article: Article;
  slug: string;
  /** true si `article` está en el idioma pedido. */
  translated: boolean;
  /** Idiomas en los que existe el artículo. */
  available: Lang[];
}

/** Artículos publicados para un idioma, con fallback a la versión en español. */
export async function getLocalizedArticles(lang: Lang): Promise<LocalizedArticle[]> {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  const originals = all.filter((a) => articleLang(a) === 'es');
  return originals.map((original) => {
    const slug = baseSlug(original);
    const versions = all.filter((a) => baseSlug(a) === slug);
    const localized = versions.find((a) => articleLang(a) === lang);
    return {
      article: localized ?? original,
      slug,
      translated: Boolean(localized),
      available: versions.map(articleLang),
    };
  });
}
