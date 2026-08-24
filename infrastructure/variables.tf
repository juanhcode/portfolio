variable "project_name" {
  description = "Nombre del proyecto, usado como prefijo de recursos y en tags."
  type        = string
  default     = "juanhoyos-portfolio"
}

variable "aws_region" {
  description = "Región AWS. Se usa us-east-1 porque CloudFront gestiona ahí funciones y (más adelante) certificados ACM."
  type        = string
  default     = "us-east-1"
}

variable "aws_profile" {
  description = "Perfil de AWS CLI a utilizar (configúralo localmente con 'aws configure --profile'). No se guardan credenciales en el repo."
  type        = string
  default     = "portfolio"
}

variable "price_class" {
  description = "Clase de precio de CloudFront. PriceClass_100 (Norteamérica + Europa) es la más económica y suficiente para un portafolio."
  type        = string
  default     = "PriceClass_100"
}

variable "default_root_object" {
  description = "Documento principal servido en la raíz."
  type        = string
  default     = "index.html"
}

# -----------------------------------------------------------------------------
# Dominio personalizado (Etapa 2). DNS gestionado externamente (Namify),
# por eso aquí solo se crea el certificado ACM y se añaden los aliases a
# CloudFront. Los registros DNS los crea el usuario en su proveedor.
# -----------------------------------------------------------------------------

variable "enable_custom_domain" {
  description = "Si es true, crea el certificado ACM y añade los dominios personalizados a CloudFront."
  type        = bool
  default     = true
}

variable "domain_name" {
  description = "Dominio apex del portafolio."
  type        = string
  default     = "juanhoyos.tech"
}

variable "subject_alternative_names" {
  description = "Dominios adicionales cubiertos por el certificado (p. ej. www)."
  type        = list(string)
  default     = ["www.juanhoyos.tech"]
}
