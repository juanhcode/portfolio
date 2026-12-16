// CloudFront Function (viewer-request) del sitio estático de Astro.
//
// 1) Normaliza la URL a su forma canónica con UNA sola redirección 301:
//      - cualquier host distinto de www.juanhoyos.tech  -> https://www.juanhoyos.tech
//      - /ruta/index.html                                -> /ruta/
//      - /ruta (sin barra final ni extensión)            -> /ruta/
//      - /sitemap.xml                                    -> /sitemap-index.xml
//    (HTTP -> HTTPS lo hace antes CloudFront con viewer_protocol_policy.)
//
// 2) Reescribe la ruta canónica al objeto de S3: /ruta/ -> /ruta/index.html
//    (S3 no resuelve el index.html de un directorio cuando se accede vía OAC).
var CANONICAL_HOST = 'www.juanhoyos.tech';

function queryString(qs) {
  var parts = [];
  for (var key in qs) {
    var param = qs[key];
    if (param.multiValue) {
      for (var i = 0; i < param.multiValue.length; i++) {
        parts.push(key + '=' + param.multiValue[i].value);
      }
    } else {
      parts.push(param.value === '' ? key : key + '=' + param.value);
    }
  }
  return parts.length ? '?' + parts.join('&') : '';
}

function redirect(uri, qs) {
  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: {
      location: { value: 'https://' + CANONICAL_HOST + uri + queryString(qs) },
      'cache-control': { value: 'public, max-age=86400' },
    },
  };
}

function handler(event) {
  var request = event.request;
  var host = request.headers.host ? request.headers.host.value.toLowerCase() : CANONICAL_HOST;
  var uri = request.uri;
  var canonicalUri = uri;

  if (canonicalUri === '/sitemap.xml') {
    canonicalUri = '/sitemap-index.xml';
  } else if (canonicalUri.endsWith('/index.html')) {
    canonicalUri = canonicalUri.slice(0, -'index.html'.length);
  } else if (!canonicalUri.endsWith('/')) {
    var lastSegment = canonicalUri.split('/').pop();
    if (lastSegment.indexOf('.') === -1) canonicalUri = canonicalUri + '/';
  }

  if (host !== CANONICAL_HOST || canonicalUri !== uri) {
    return redirect(canonicalUri, request.querystring);
  }

  if (uri.endsWith('/')) request.uri = uri + 'index.html';
  return request;
}
