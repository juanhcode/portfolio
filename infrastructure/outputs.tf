output "bucket_name" {
  description = "Nombre del bucket S3 donde se suben los archivos del portafolio."
  value       = aws_s3_bucket.site.id
}

output "cloudfront_distribution_id" {
  description = "ID de la distribución CloudFront (necesario para invalidar caché)."
  value       = aws_cloudfront_distribution.site.id
}

output "cloudfront_domain_name" {
  description = "Dominio público de CloudFront. Accede al portafolio aquí."
  value       = aws_cloudfront_distribution.site.domain_name
}

output "site_url" {
  description = "URL completa del portafolio (dominio CloudFront)."
  value       = "https://${aws_cloudfront_distribution.site.domain_name}"
}

# -----------------------------------------------------------------------------
# Etapa 2 — Registros DNS que debes crear en tu proveedor (Namify).
# -----------------------------------------------------------------------------

# Registros CNAME de validación del certificado ACM. Créalos en Namify tal cual
# (name -> value). En cuanto propaguen, ACM valida el certificado.
output "acm_validation_records" {
  description = "Registros CNAME de validación de ACM para crear en Namify."
  value = var.enable_custom_domain ? [
    for o in aws_acm_certificate.site[0].domain_validation_options : {
      name  = o.resource_record_name
      type  = o.resource_record_type
      value = o.resource_record_value
    }
  ] : []
}

# Destino al que deben apuntar tus dominios (el dominio de CloudFront).
output "dns_target_cloudfront" {
  description = "Valor destino para los registros de tus dominios (CNAME/ALIAS hacia CloudFront)."
  value       = aws_cloudfront_distribution.site.domain_name
}
