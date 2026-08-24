import fs from 'node:fs';
import path from 'node:path';

// Carpeta raíz donde viven las fotografías de las charlas.
// Están en /public para que se sirvan directamente por URL.
const CHARLAS_ROOT = path.resolve(process.cwd(), 'public', 'charlas');

const IMAGE_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.gif',
  '.svg',
]);

/**
 * Devuelve las URLs públicas de las fotografías de una charla, ordenadas por
 * nombre de archivo. Lee automáticamente el contenido de la carpeta
 * `public/charlas/<folder>/`, de modo que basta con soltar imágenes ahí para
 * que aparezcan en la galería (no hay que listarlas manualmente).
 *
 * @param folder Nombre de la carpeta de la charla (campo `photosFolder` o el id de la charla).
 */
export function getTalkPhotos(folder: string): string[] {
  if (!folder) return [];

  const dir = path.join(CHARLAS_ROOT, folder);

  let entries: string[];
  try {
    entries = fs.readdirSync(dir);
  } catch {
    // La carpeta aún no existe o está vacía.
    return [];
  }

  return entries
    .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }))
    .map((file) => `/charlas/${folder}/${file}`);
}
