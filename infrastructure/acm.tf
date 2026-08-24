# -----------------------------------------------------------------------------
# ACM: certificado TLS para el dominio personalizado (Etapa 2).
# Debe estar en us-east-1 para poder usarse en CloudFront.
# Validación por DNS: como el DNS está en un proveedor externo (Namify),
# Terraform NO crea los registros; los expone como output para que los añadas
# manualmente en Namify. La validación se completa sola tras la propagación.
# -----------------------------------------------------------------------------

resource "aws_acm_certificate" "site" {
  count = var.enable_custom_domain ? 1 : 0

  domain_name               = var.domain_name
  subject_alternative_names = var.subject_alternative_names
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

# Espera a que el certificado quede validado (ISSUED). Este recurso se
# completará una vez hayas creado en Namify los registros CNAME de validación
# que aparecen en el output "acm_validation_records".
resource "aws_acm_certificate_validation" "site" {
  count = var.enable_custom_domain ? 1 : 0

  certificate_arn = aws_acm_certificate.site[0].arn

  timeouts {
    create = "45m"
  }
}
