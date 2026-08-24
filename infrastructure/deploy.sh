#!/usr/bin/env bash
#
# Despliega el portafolio ya compilado (carpeta dist/) a S3 + CloudFront.
#
# Uso:
#   npm run deploy          (ejecuta build + este script)
#   bash infrastructure/deploy.sh
#
# Requisitos: AWS CLI configurado, Terraform aplicado (infra creada).
set -euo pipefail

# Directorios
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"

# Perfil AWS (coincide con el default de variables.tf; se puede sobreescribir).
AWS_PROFILE="${AWS_PROFILE:-portfolio}"
export AWS_PROFILE

echo "==> Perfil AWS: $AWS_PROFILE"

# Verificaciones previas
if [ ! -d "$DIST_DIR" ]; then
  echo "ERROR: no existe $DIST_DIR. Ejecuta primero 'npm run build'." >&2
  exit 1
fi

# Obtener outputs de Terraform (bucket y distribution id).
echo "==> Leyendo outputs de Terraform..."
BUCKET="$(terraform -chdir="$SCRIPT_DIR" output -raw bucket_name)"
DIST_ID="$(terraform -chdir="$SCRIPT_DIR" output -raw cloudfront_distribution_id)"

if [ -z "$BUCKET" ] || [ -z "$DIST_ID" ]; then
  echo "ERROR: no se pudieron leer los outputs de Terraform. ¿Ejecutaste 'terraform apply'?" >&2
  exit 1
fi

echo "==> Bucket:       $BUCKET"
echo "==> Distribution: $DIST_ID"

# 1) Subir assets con hash (immutables) con caché larga.
#    Astro versiona los assets en /_astro/ con hash en el nombre.
echo "==> Sincronizando assets inmutables (_astro/)..."
aws s3 sync "$DIST_DIR/" "s3://$BUCKET/" \
  --delete \
  --exclude "*.html" \
  --cache-control "public,max-age=31536000,immutable"

# 2) Subir HTML sin caché de navegador (siempre revalida).
echo "==> Sincronizando HTML (no-cache)..."
aws s3 sync "$DIST_DIR/" "s3://$BUCKET/" \
  --delete \
  --exclude "*" \
  --include "*.html" \
  --cache-control "public,max-age=0,must-revalidate" \
  --content-type "text/html; charset=utf-8"

# 3) Invalidar CloudFront solo para el HTML (los assets con hash no cambian de
#    nombre, así que no necesitan invalidación). Esto minimiza costos.
echo "==> Invalidando caché de CloudFront (HTML)..."
INVALIDATION_ID="$(aws cloudfront create-invalidation \
  --distribution-id "$DIST_ID" \
  --paths "/" "/index.html" "/*/index.html" "/*.html" \
  --query 'Invalidation.Id' --output text)"

echo "==> Invalidación creada: $INVALIDATION_ID"

DOMAIN="$(terraform -chdir="$SCRIPT_DIR" output -raw cloudfront_domain_name)"
echo ""
echo "✅ Despliegue completado."
echo "   Portafolio disponible en: https://$DOMAIN"
