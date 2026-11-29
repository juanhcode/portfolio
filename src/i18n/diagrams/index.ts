import type { Lang } from '../config';
import { k8sEksDiagrams } from './k8s-eks';

/** Diccionarios ES → idioma de todos los diagramas de artículos. */
const dictionaries = [k8sEksDiagrams];

/** Traduce un texto de diagrama; si no hay traducción devuelve el original. */
export function translateDiagram(text: string, lang: Lang): string {
  if (lang === 'es') return text;
  for (const d of dictionaries) {
    const hit = d[lang].get(text);
    if (hit !== undefined) return hit;
  }
  return text;
}

/** Traduce los nodos de texto de un fragmento HTML/SVG ya renderizado. */
export function translateDiagramHtml(html: string, lang: Lang): string {
  if (lang === 'es') return html;
  const dec = (s: string) =>
    s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const enc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return html.replace(/>([^<>]+)</g, (whole, raw: string) => {
    const text = dec(raw).trim();
    if (!text) return whole;
    const tr = translateDiagram(text, lang);
    return tr === text ? whole : `>${enc(tr)}<`;
  });
}
