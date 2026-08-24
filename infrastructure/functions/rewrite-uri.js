// CloudFront Function (viewer-request) que adapta las rutas del sitio estático
// de Astro al almacenamiento en S3.
//
// Astro genera páginas como:
//   /            -> /index.html
//   /talks       -> /talks/index.html
//   /en/         -> /en/index.html
//   /en/talks    -> /en/talks/index.html
//
// S3 no resuelve automáticamente el "index.html" de un directorio cuando se
// accede vía OAC, así que reescribimos la URI aquí.
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  // Si la URI termina en "/", servir el index de ese directorio.
  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
    return request;
  }

  // Si la URI no tiene extensión de archivo (p. ej. /talks o /en/talks),
  // tratarla como un directorio y servir su index.html.
  var lastSegment = uri.split('/').pop();
  if (lastSegment.indexOf('.') === -1) {
    request.uri = uri + '/index.html';
  }

  return request;
}
