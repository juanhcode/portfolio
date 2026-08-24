# CloudFront es un servicio global; sus recursos (distribución, funciones y,
# más adelante, certificados ACM) se gestionan desde us-east-1.
# Fijamos esa región para todo el stack por simplicidad.
provider "aws" {
  region  = var.aws_region
  profile = var.aws_profile

  default_tags {
    tags = {
      Project     = var.project_name
      Environment = "prod"
      ManagedBy   = "Terraform"
    }
  }
}
