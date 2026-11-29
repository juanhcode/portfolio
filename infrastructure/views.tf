# -----------------------------------------------------------------------------
# Contador de visitas de los artículos.
#
#   Navegador ──POST/GET /api/views/<slug>──▶ CloudFront ──OAC (SigV4)──▶ Lambda Function URL
#                                                                            │
#                                                                            ▼
#                                                                        DynamoDB
#
# - La API vive en el mismo dominio que el sitio (/api/*), así que no hay CORS.
# - La Function URL exige IAM: solo CloudFront (vía OAC) puede invocarla.
# - DynamoDB en modo bajo demanda: con este tráfico el costo es prácticamente 0.
# -----------------------------------------------------------------------------

resource "aws_dynamodb_table" "views" {
  name         = "${var.project_name}-article-views"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "slug"

  attribute {
    name = "slug"
    type = "S"
  }

  server_side_encryption {
    enabled = true
  }

  # El contador es lo único que guarda; protegerlo contra un borrado accidental.
  deletion_protection_enabled = true

  point_in_time_recovery {
    enabled = false
  }
}

data "archive_file" "views" {
  type        = "zip"
  source_dir  = "${path.module}/lambda/views"
  output_path = "${path.module}/.build/views.zip"
}

resource "aws_iam_role" "views" {
  name = "${var.project_name}-views-lambda"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
      Action    = "sts:AssumeRole"
    }]
  })
}

resource "aws_iam_role_policy" "views" {
  name = "dynamodb-and-logs"
  role = aws_iam_role.views.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action   = ["dynamodb:GetItem", "dynamodb:UpdateItem"]
        Resource = aws_dynamodb_table.views.arn
      },
      {
        Effect   = "Allow"
        Action   = ["logs:CreateLogStream", "logs:PutLogEvents"]
        Resource = "${aws_cloudwatch_log_group.views.arn}:*"
      },
    ]
  })
}

resource "aws_cloudwatch_log_group" "views" {
  name              = "/aws/lambda/${var.project_name}-views"
  retention_in_days = 14
}

resource "aws_lambda_function" "views" {
  function_name    = "${var.project_name}-views"
  role             = aws_iam_role.views.arn
  runtime          = "nodejs22.x"
  architectures    = ["arm64"]
  handler          = "index.handler"
  filename         = data.archive_file.views.output_path
  source_code_hash = data.archive_file.views.output_base64sha256
  memory_size      = 128
  timeout          = 5

  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.views.name
      SITE_URL   = "https://www.${var.domain_name}"
    }
  }

  depends_on = [aws_cloudwatch_log_group.views]
}

resource "aws_lambda_function_url" "views" {
  function_name      = aws_lambda_function.views.function_name
  authorization_type = "AWS_IAM"
}

# CloudFront firma las peticiones a la Function URL con SigV4.
resource "aws_cloudfront_origin_access_control" "views" {
  name                              = "${var.project_name}-views-oac"
  description                       = "OAC para invocar la Lambda del contador de visitas"
  origin_access_control_origin_type = "lambda"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

# Las Function URLs con IAM requieren ambos permisos para el invocador.
resource "aws_lambda_permission" "views_cloudfront_url" {
  statement_id           = "AllowCloudFrontInvokeFunctionUrl"
  action                 = "lambda:InvokeFunctionUrl"
  function_name          = aws_lambda_function.views.function_name
  principal              = "cloudfront.amazonaws.com"
  source_arn             = aws_cloudfront_distribution.site.arn
  function_url_auth_type = "AWS_IAM"
}

resource "aws_lambda_permission" "views_cloudfront_invoke" {
  statement_id  = "AllowCloudFrontInvokeFunction"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.views.function_name
  principal     = "cloudfront.amazonaws.com"
  source_arn    = aws_cloudfront_distribution.site.arn
}

# Políticas gestionadas para el comportamiento /api/*.
data "aws_cloudfront_cache_policy" "caching_disabled" {
  name = "Managed-CachingDisabled"
}

# Reenvía cabeceras (User-Agent) y query string, pero no Host:
# la Function URL necesita recibir su propio Host.
data "aws_cloudfront_origin_request_policy" "all_viewer_except_host" {
  name = "Managed-AllViewerExceptHostHeader"
}

locals {
  views_origin_domain = trimsuffix(trimprefix(aws_lambda_function_url.views.function_url, "https://"), "/")
}
