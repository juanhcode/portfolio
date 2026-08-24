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
