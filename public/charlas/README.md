# Fotografías de las charlas

Cada charla tiene su propia carpeta dentro de `public/charlas/`.

## Cómo agregar fotos a una charla

1. Crea (o usa) la carpeta de la charla. El nombre de la carpeta debe coincidir
   con el campo `photosFolder` del archivo markdown de la charla en
   `src/content/talks/<charla>.md`. Si no se define `photosFolder`, se usa el
   `id` (slug) del archivo de la charla.

   Ejemplo:

   ```text
   public/charlas/
   └── 2026-05-11-tu-ruta-en-aws/
       ├── foto-01.jpg
       ├── foto-02.jpg
       └── foto-03.jpg
   ```

2. Copia las imágenes dentro de esa carpeta. Formatos soportados:
   `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif`, `.svg`.

3. Listo. La galería de la charla detecta y muestra las imágenes
   automáticamente, ordenadas por nombre de archivo. No hay que tocar código
   ni listar las fotos manualmente.

> Recomendación: nombra los archivos con un orden claro (`foto-01`, `foto-02`, ...)
> para controlar cómo aparecen en la galería.
