# -----------------------------------------------------------------------------
# S3: almacenamiento de los archivos estáticos del portafolio.
# El bucket es COMPLETAMENTE PRIVADO. Solo CloudFront (vía OAC) puede leerlo.
# -----------------------------------------------------------------------------

# Sufijo aleatorio para garantizar un nombre de bucket único globalmente.
resource "random_id" "bucket_suffix" {
  byte_length = 4
}

resource "aws_s3_bucket" "site" {
  bucket = "${var.project_name}-site-${random_id.bucket_suffix.hex}"
}

# Bloqueo total de acceso público: el bucket nunca es accesible directamente.
resource "aws_s3_bucket_public_access_block" "site" {
  bucket = aws_s3_bucket.site.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# Propiedad de objetos: el bucket owner es dueño de todo (sin ACLs).
resource "aws_s3_bucket_ownership_controls" "site" {
  bucket = aws_s3_bucket.site.id
  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}

# Cifrado en reposo con claves gestionadas por S3 (SSE-S3), sin costo adicional.
resource "aws_s3_bucket_server_side_encryption_configuration" "site" {
  bucket = aws_s3_bucket.site.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
    bucket_key_enabled = true
  }
}

# Versionado: permite recuperar versiones anteriores del sitio si algo falla.
resource "aws_s3_bucket_versioning" "site" {
  bucket = aws_s3_bucket.site.id
  versioning_configuration {
    status = "Enabled"
  }
}

# Ciclo de vida: limpia versiones antiguas para no acumular costos de storage.
resource "aws_s3_bucket_lifecycle_configuration" "site" {
  bucket = aws_s3_bucket.site.id

  rule {
    id     = "expire-noncurrent-versions"
    status = "Enabled"

    filter {}

    noncurrent_version_expiration {
      noncurrent_days = 30
    }

    abort_incomplete_multipart_upload {
      days_after_initiation = 7
    }
  }
}
