# -----------------------------------------------------------------------------
# DNS de juanhoyos.tech en Route 53.
#
# Namify (el registrador) no permite ALIAS/CNAME en la raíz del dominio, así que
# el apex no podía apuntar a CloudFront. Con Route 53 el apex es un ALIAS a la
# distribución, y la CloudFront Function lo redirige (301) a https://www.
#
# Después del primer apply, en Namify se cambian los nameservers por los de
# output "route53_nameservers".
#
# Incluye también los registros de otros proyectos que vivían en Namify
# (runbook y aprende, en otra distribución de CloudFront) para no perderlos.
# -----------------------------------------------------------------------------

resource "aws_route53_zone" "main" {
  name    = var.domain_name
  comment = "DNS de ${var.domain_name} (antes en Namify)"
}

locals {
  cloudfront_zone_id = "Z2FDTNDATAQYW2" # zona hospedada fija de todas las distribuciones CloudFront
  other_projects_cf  = "d1lo2mb7334nrz.cloudfront.net"
}

# Apex -> CloudFront (ALIAS, IPv4 e IPv6). La función redirige a www.
resource "aws_route53_record" "apex" {
  for_each = toset(["A", "AAAA"])

  zone_id = aws_route53_zone.main.zone_id
  name    = var.domain_name
  type    = each.value

  alias {
    name                   = aws_cloudfront_distribution.site.domain_name
    zone_id                = local.cloudfront_zone_id
    evaluate_target_health = false
  }
}

# www -> CloudFront (igual que en Namify).
resource "aws_route53_record" "www" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "www.${var.domain_name}"
  type    = "CNAME"
  ttl     = 300
  records = [aws_cloudfront_distribution.site.domain_name]
}

# Validación DNS del certificado ACM del portafolio (necesaria para su renovación).
resource "aws_route53_record" "acm_validation" {
  for_each = var.enable_custom_domain ? {
    for o in aws_acm_certificate.site[0].domain_validation_options : o.domain_name => o
  } : {}

  zone_id         = aws_route53_zone.main.zone_id
  name            = each.value.resource_record_name
  type            = each.value.resource_record_type
  ttl             = 300
  records         = [each.value.resource_record_value]
  allow_overwrite = true
}

# Otros proyectos: stowlab.juanhoyos.tech (sitio de cursos) y sus dominios
# anteriores runbook y aprende, que redirigen (301) a stowlab.
resource "aws_route53_record" "other_projects" {
  for_each = {
    "stowlab"                                   = local.other_projects_cf
    "runbook"                                   = local.other_projects_cf
    "aprende"                                   = local.other_projects_cf
    "_35107688ec2cd5526dcb2b3f422bdb65.stowlab" = "_3d6b5ce76441fa468e1a2ca042205de7.wzccmgtwzk.acm-validations.aws"
    "_020f041b220148911ed4ddbfd91ba42e.runbook" = "_f26fcf026a5f5af7f40b4e2430175f1d.wzccmgtwzk.acm-validations.aws"
    "_8b444b7247237c8bfb0b67c4487e1cc0.aprende" = "_b49e5ee7ed9c0989a616b9bb4c50adca.wzccmgtwzk.acm-validations.aws"
  }

  zone_id = aws_route53_zone.main.zone_id
  name    = "${each.key}.${var.domain_name}"
  type    = "CNAME"
  ttl     = 300
  records = [each.value]
}

# Verificación de propiedad de Google Search Console.
resource "aws_route53_record" "txt" {
  zone_id = aws_route53_zone.main.zone_id
  name    = var.domain_name
  type    = "TXT"
  ttl     = 300
  records = ["google-site-verification=jERRseF3fgErbWijTvj9mujgJD7zfpTk4ReA0RDOHWA"]
}

output "route53_nameservers" {
  description = "Nameservers de Route 53: configúralos en Namify (Nameservers personalizados)."
  value       = aws_route53_zone.main.name_servers
}
