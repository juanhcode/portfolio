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
  description = "URL completa del portafolio."
  value       = "https://${aws_cloudfront_distribution.site.domain_name}"
}
