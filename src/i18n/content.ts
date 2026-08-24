import type { Lang } from './config';
import { defaultLang } from './config';

type I18nField = { es: string; en?: string; de?: string } | undefined;

/** Resuelve un campo i18n de contenido con fallback al español. */
export function field(value: I18nField, lang: Lang): string {
  if (!value) return '';
  return value[lang] ?? value[defaultLang] ?? '';
}

/**
 * Convierte el markdown simple de las charlas (encabezados ## y listas -) en HTML.
 * Solo soporta el subconjunto usado en los cuerpos de las charlas.
 */
export function renderTalkBody(md: string): string {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let inList = false;
  let paragraph: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      html.push(`<p>${paragraph.join(' ')}</p>`);
      paragraph = [];
    }
  };
  const closeList = () => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line === '') {
      flushParagraph();
      closeList();
      continue;
    }
    if (line.startsWith('## ')) {
      flushParagraph();
      closeList();
      html.push(`<h2>${line.slice(3)}</h2>`);
      continue;
    }
    if (line.startsWith('- ')) {
      flushParagraph();
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${line.slice(2)}</li>`);
      continue;
    }
    paragraph.push(line);
  }
  flushParagraph();
  closeList();
  return html.join('\n');
}
