# -----------------------------------------------------------------------------
# Bucket policy: permite SOLO a esta distribución de CloudFront (vía OAC) leer
# los objetos. Ningún otro principal tiene acceso. Mínimo privilegio.
# -----------------------------------------------------------------------------

data "aws_iam_policy_document" "site" {
  statement {
    sid    = "AllowCloudFrontServicePrincipalReadOnly"
    effect = "Allow"

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.site.arn}/*"]

    # Solo la distribución concreta de este stack puede acceder.
    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.site.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "site" {
  bucket = aws_s3_bucket.site.id
  policy = data.aws_iam_policy_document.site.json

  # Asegura que el bloqueo de acceso público exista antes de aplicar la policy.
  depends_on = [aws_s3_bucket_public_access_block.site]
}
