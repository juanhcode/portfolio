# -----------------------------------------------------------------------------
# CloudFront: CDN y único punto de acceso público al portafolio.
# Usa Origin Access Control (OAC) para leer del bucket S3 privado.
# -----------------------------------------------------------------------------

# Origin Access Control: mecanismo actual recomendado por AWS (reemplaza al
# antiguo Origin Access Identity, ya deprecado) para que CloudFront firme las
# peticiones a S3 con SigV4.
resource "aws_cloudfront_origin_access_control" "site" {
  name                              = "${var.project_name}-oac"
  description                       = "OAC para acceder al bucket S3 privado del portafolio"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

# Función viewer-request: reescribe rutas de directorio a index.html (Astro).
resource "aws_cloudfront_function" "rewrite_uri" {
  name    = "${var.project_name}-rewrite-uri"
  runtime = "cloudfront-js-2.0"
  comment = "Reescribe rutas de directorio a index.html para el sitio estático de Astro"
  publish = true
  code    = file("${path.module}/functions/rewrite-uri.js")
}

# Políticas gestionadas por AWS (recomendadas, siempre actualizadas):
# - CachingOptimized: buena estrategia de caché para contenido estático.
data "aws_cloudfront_cache_policy" "caching_optimized" {
  name = "Managed-CachingOptimized"
}

# - SecurityHeadersPolicy: añade cabeceras de seguridad razonables
#   (HSTS, X-Content-Type-Options, Referrer-Policy, etc.).
data "aws_cloudfront_response_headers_policy" "security_headers" {
  name = "Managed-SecurityHeadersPolicy"
}

resource "aws_cloudfront_distribution" "site" {
  enabled             = true
  comment             = "${var.project_name} - portafolio estático"
  default_root_object = var.default_root_object
  price_class         = var.price_class
  http_version        = "http2and3"
  is_ipv6_enabled     = true

  # -- Origen: el bucket S3 privado, accedido mediante OAC --
  origin {
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_id                = "s3-${aws_s3_bucket.site.id}"
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  default_cache_behavior {
    target_origin_id       = "s3-${aws_s3_bucket.site.id}"
    viewer_protocol_policy = "redirect-to-https" # HTTP -> HTTPS
    allowed_methods        = ["GET", "HEAD", "OPTIONS"]
    cached_methods         = ["GET", "HEAD"]
    compress               = true # compresión Gzip/Brotli automática

    cache_policy_id            = data.aws_cloudfront_cache_policy.caching_optimized.id
    response_headers_policy_id = data.aws_cloudfront_response_headers_policy.security_headers.id

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.rewrite_uri.arn
    }
  }

  # Respuestas de error personalizadas: si una ruta no existe, servir index.html
  # (permite manejar rutas del lado del cliente y muestra el sitio en vez de XML de S3).
  custom_error_response {
    error_code            = 403
    response_code         = 404
    response_page_path    = "/index.html"
    error_caching_min_ttl = 10
  }

  custom_error_response {
    error_code            = 404
    response_code         = 404
    response_page_path    = "/index.html"
    error_caching_min_ttl = 10
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  # -- Certificado / dominio --
  # ETAPA 1 (actual): usamos el certificado y el dominio por defecto de CloudFront
  # (*.cloudfront.net). No hay dominio personalizado ni ACM.
  #
  # ETAPA 2 (futuro): para juanhoyos.tech habrá que:
  #   - añadir "aliases = [\"juanhoyos.tech\", \"www.juanhoyos.tech\"]"
  #   - reemplazar este bloque por "acm_certificate_arn", "ssl_support_method" y
  #     "minimum_protocol_version".
  # La arquitectura ya está lista para ese cambio sin rehacer nada más.
  viewer_certificate {
    cloudfront_default_certificate = true
  }
}
