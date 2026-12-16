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

# Función viewer-request: redirige (301) a la URL canónica y reescribe rutas de
# directorio a index.html (Astro).
resource "aws_cloudfront_function" "rewrite_uri" {
  name    = "${var.project_name}-rewrite-uri"
  runtime = "cloudfront-js-2.0"
  comment = "301 a la URL canonica (www, barra final) y reescritura a index.html"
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

  # Dominios personalizados (Etapa 2). Solo se añaden si enable_custom_domain=true
  # y el certificado ACM ya está validado (ISSUED).
  aliases = var.enable_custom_domain ? concat([var.domain_name], var.subject_alternative_names) : []

  # -- Origen: el bucket S3 privado, accedido mediante OAC --
  origin {
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_id                = "s3-${aws_s3_bucket.site.id}"
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  # -- Origen: Lambda del contador de visitas (Function URL con IAM, vía OAC) --
  origin {
    domain_name              = local.views_origin_domain
    origin_id                = "lambda-views"
    origin_access_control_id = aws_cloudfront_origin_access_control.views.id

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "https-only"
      origin_ssl_protocols   = ["TLSv1.2"]
    }
  }

  # /api/* va a la Lambda, sin caché (cada visita debe llegar al contador).
  ordered_cache_behavior {
    path_pattern           = "/api/*"
    target_origin_id       = "lambda-views"
    viewer_protocol_policy = "https-only"
    allowed_methods        = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
    cached_methods         = ["GET", "HEAD"]
    compress               = true

    cache_policy_id            = data.aws_cloudfront_cache_policy.caching_disabled.id
    origin_request_policy_id   = data.aws_cloudfront_origin_request_policy.all_viewer_except_host.id
    response_headers_policy_id = data.aws_cloudfront_response_headers_policy.security_headers.id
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

  # Respuestas de error: si una ruta no existe, servir la página 404 de Astro con
  # código 404 real. S3 vía OAC responde 403 (no 404) a objetos inexistentes.
  custom_error_response {
    error_code            = 403
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 10
  }

  custom_error_response {
    error_code            = 404
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 10
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  # -- Certificado / dominio --
  # Etapa 1: certificado por defecto de CloudFront (*.cloudfront.net).
  # Etapa 2: certificado ACM del dominio personalizado (juanhoyos.tech + www).
  # El bloque se elige según enable_custom_domain.
  dynamic "viewer_certificate" {
    for_each = var.enable_custom_domain ? [1] : []
    content {
      acm_certificate_arn      = aws_acm_certificate_validation.site[0].certificate_arn
      ssl_support_method       = "sni-only"
      minimum_protocol_version = "TLSv1.2_2021"
    }
  }

  dynamic "viewer_certificate" {
    for_each = var.enable_custom_domain ? [] : [1]
    content {
      cloudfront_default_certificate = true
    }
  }
}
