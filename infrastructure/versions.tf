terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    archive = {
      source  = "hashicorp/archive"
      version = "~> 2.7"
    }
  }

  # Estado local: simple para un proyecto personal de un solo desarrollador.
  # El archivo terraform.tfstate se guarda localmente y se ignora en git.
  # Si en el futuro quieres estado remoto, aquí puedes añadir un backend "s3".
}
