export const languages = {
  es: 'Español',
  en: 'English',
  de: 'Deutsch',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'es';

export const langCodes = Object.keys(languages) as Lang[];

/** Obtiene el idioma activo a partir de la URL. */
export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split('/');
  if (maybeLang && maybeLang in languages) return maybeLang as Lang;
  return defaultLang;
}

/** Añade la barra final a una ruta de página (no a archivos con extensión). */
export function withTrailingSlash(path: string): string {
  if (path.endsWith('/')) return path;
  const last = path.split('/').pop() ?? '';
  return last.includes('.') ? path : `${path}/`;
}

/**
 * Devuelve una ruta con el prefijo de idioma correcto, siempre con barra final
 * (la forma canónica en que CloudFront sirve las páginas).
 * El idioma por defecto (es) no lleva prefijo.
 */
export function localizedPath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return withTrailingSlash(clean);
  if (clean === '/') return `/${lang}/`;
  return withTrailingSlash(`/${lang}${clean}`);
}

/**
 * A partir de la URL actual, calcula la ruta equivalente en otro idioma.
 * Sirve para el selector de idioma manteniendo al usuario en la misma página.
 */
export function switchLangPath(url: URL, targetLang: Lang): string {
  const currentLang = getLangFromUrl(url);
  let path = url.pathname;

  // Quitar el prefijo del idioma actual (si lo tiene).
  if (currentLang !== defaultLang) {
    path = path.replace(new RegExp(`^/${currentLang}`), '') || '/';
  }
  if (path === '') path = '/';

  return localizedPath(path, targetLang);
}
