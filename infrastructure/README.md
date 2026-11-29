# Infraestructura — Portafolio en AWS (S3 + CloudFront)

Infraestructura como código (Terraform) para desplegar el portafolio (sitio
estático de Astro) en AWS usando **S3 privado + CloudFront + Origin Access
Control (OAC)**.

> **Etapa actual:** despliegue con el dominio por defecto de CloudFront
> (`https://xxxxxxxx.cloudfront.net`).
> **Etapa 2 (pendiente):** integración del dominio `juanhoyos.tech` (ver el
> final de este documento). Aún no está implementada.

---

## Arquitectura

```text
Usuario
   │  HTTPS
   ▼
CloudFront  ── CloudFront Function (reescribe rutas → index.html)
   │
   │  OAC (SigV4)
   ▼
S3 privado (bloqueo de acceso público total)
   │
   ▼
Archivos estáticos del portafolio (carpeta dist/)
```

- **S3** guarda los archivos del build. Es **completamente privado**: no tiene
  acceso público y su policy solo permite lectura a esta distribución de
  CloudFront.
- **CloudFront** es el único punto de acceso público. Sirve por HTTPS, redirige
  HTTP→HTTPS, comprime contenido y cachea de forma óptima.
- **OAC** (Origin Access Control) es el mecanismo actual de AWS (reemplaza al
  OAI, deprecado) para que CloudFront lea del bucket privado firmando con SigV4.
- Una **CloudFront Function** reescribe rutas de directorio (`/talks`, `/en/`) a
  su `index.html`, necesario porque Astro genera páginas en subcarpetas.

---

## Recursos AWS creados

| Recurso | Propósito |
|---|---|
| `aws_s3_bucket` | Almacena los archivos estáticos |
| `aws_s3_bucket_public_access_block` | Bloquea todo acceso público |
| `aws_s3_bucket_ownership_controls` | Sin ACLs (BucketOwnerEnforced) |
| `aws_s3_bucket_server_side_encryption_configuration` | Cifrado en reposo (SSE-S3) |
| `aws_s3_bucket_versioning` | Versionado de objetos |
| `aws_s3_bucket_lifecycle_configuration` | Expira versiones antiguas (30 días) |
| `aws_s3_bucket_policy` | Permite solo a CloudFront (vía OAC) leer |
| `aws_cloudfront_origin_access_control` | OAC para acceso privado a S3 |
| `aws_cloudfront_function` | Reescribe rutas de directorio a index.html |
| `aws_cloudfront_distribution` | CDN y punto de acceso público (HTTPS) |
| `random_id` | Sufijo único para el nombre del bucket |

Políticas gestionadas por AWS usadas (siempre actualizadas):
- **CachingOptimized** (caché de contenido estático).
- **SecurityHeadersPolicy** (HSTS, X-Content-Type-Options, Referrer-Policy…).

---

## Requisitos previos

- [Terraform](https://developer.hashicorp.com/terraform/downloads) >= 1.5
- [AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- Node.js + npm (para construir el portafolio)
- Una cuenta de AWS con permisos para S3 y CloudFront.

---

## Configuración de AWS

Configura un perfil de AWS CLI local (las credenciales **no** se guardan en el
repositorio):

```bash
aws configure --profile juanhoyos
```

Te pedirá Access Key, Secret, región (`us-east-1`) y formato (`json`).

Opcionalmente, copia el archivo de variables de ejemplo y ajústalo:

```bash
cp infrastructure/terraform.tfvars.example infrastructure/terraform.tfvars
```

Por defecto el perfil esperado es `portfolio`. Si usas otro nombre, cámbialo en
`terraform.tfvars` (variable `aws_profile`) y exporta `AWS_PROFILE` al desplegar.

---

## Desplegar la infraestructura (primera vez)

```bash
# 1. Inicializar Terraform (descarga el provider de AWS)
npm run infra:init

# 2. Revisar el plan (opcional pero recomendado)
npm run infra:plan

# 3. Crear la infraestructura
npm run infra:apply
```

CloudFront tarda unos minutos en desplegarse por completo la primera vez.

### Obtener la URL de CloudFront

```bash
terraform -chdir=infrastructure output site_url
```

Devuelve algo como `https://d1234abcd.cloudfront.net`.

---

## Desplegar una nueva versión del portafolio

Con la infraestructura ya creada, un solo comando compila y publica:

```bash
npm run deploy
```

Esto ejecuta:
1. `astro build` → genera la carpeta `dist/`.
2. Sube los archivos a S3 con estrategias de caché diferenciadas:
   - Assets con hash (`_astro/…`): caché larga e inmutable (1 año).
   - HTML: sin caché de navegador (siempre revalida).
3. Invalida en CloudFront **solo el HTML** (los assets con hash no cambian de
   nombre, así se evita invalidar de más y se minimizan costos).

Al terminar imprime la URL del portafolio.

---

## Invalidar la caché manualmente (si es necesario)

Normalmente `npm run deploy` ya invalida el HTML. Si necesitas forzar una
invalidación total:

```bash
DIST_ID=$(terraform -chdir=infrastructure output -raw cloudfront_distribution_id)
aws cloudfront create-invalidation --profile juanhoyos \
  --distribution-id "$DIST_ID" --paths "/*"
```

> Nota de costos: AWS incluye 1.000 rutas de invalidación gratis al mes.
> Invalidar `/*` cuenta como 1 ruta. Aun así, invalidar solo el HTML (como hace
> el script) es más limpio y suficiente en la mayoría de casos.

---

## Destruir la infraestructura

```bash
npm run infra:destroy
```

> El bucket debe estar vacío o Terraform lo vaciará según la configuración. Si
> el destroy falla por objetos versionados, vacía el bucket primero:
> ```bash
> BUCKET=$(terraform -chdir=infrastructure output -raw bucket_name)
> aws s3 rm "s3://$BUCKET" --recursive --profile juanhoyos
> ```
> y vuelve a ejecutar el destroy.

---

## Costos

Arquitectura pensada para ser muy económica en un portafolio de bajo tráfico:

- **S3**: pagas solo por almacenamiento (unos pocos MB) y peticiones. Céntimos.
- **CloudFront**: `PriceClass_100` (Norteamérica + Europa), la opción más barata.
  Incluye una capa gratuita generosa de transferencia y peticiones.
- **CloudFront Functions**: muy baratas (millones de invocaciones por muy poco).
- **SSE-S3**: cifrado sin costo adicional.
- **Sin NAT, sin servidores, sin bases de datos**: no hay costos fijos por hora.

Decisiones que podrían generar costo y por qué se incluyen:
- **Versionado de S3**: permite recuperar el sitio si un deploy sale mal. El
  lifecycle borra versiones antiguas a los 30 días para acotar el storage.

---

## Problemas comunes

- **`terraform output` vacío / el deploy falla al leer outputs**
  No has aplicado la infraestructura. Ejecuta `npm run infra:apply`.

- **403 / AccessDenied al abrir la URL**
  Suele ser propagación inicial de CloudFront (espera unos minutos) o que aún no
  has hecho `npm run deploy` para subir los archivos.

- **Veo una versión antigua del sitio**
  La caché de CloudFront. `npm run deploy` invalida el HTML; si persiste, haz una
  invalidación total (ver sección anterior) o prueba en incógnito.

- **El destroy falla por el bucket no vacío**
  Vacía el bucket manualmente (ver sección Destruir) y reintenta.

- **`Error: profile not found`**
  Configura el perfil: `aws configure --profile juanhoyos`, o ajusta
  `aws_profile` en `terraform.tfvars`.

---

## Etapa 2 — Dominio personalizado `juanhoyos.tech`

**DNS gestionado externamente en Namify** (no se usa Route 53). Terraform crea el
certificado ACM y añade los dominios a CloudFront; los registros DNS se crean
manualmente en Namify.

### Estado actual

| Elemento | Estado |
|---|---|
| Certificado ACM (`juanhoyos.tech` + `www.juanhoyos.tech`, us-east-1, validado por DNS) | ✅ Implementado |
| Aliases en CloudFront | ✅ Implementado |
| `viewer_certificate` con ACM (TLS 1.2_2021, sni-only) | ✅ Implementado |
| `www.juanhoyos.tech` (CNAME → CloudFront) | ✅ **Funciona con HTTPS** |
| `juanhoyos.tech` (apex) | ⏳ **Pendiente** (ver abajo) |

Sitio en producción: **https://www.juanhoyos.tech**

### Cómo está configurado (Opción B — DNS en Namify)

Activado con la variable `enable_custom_domain = true` (ver `variables.tf`).

- `acm.tf`: certificado ACM + validación por DNS.
- `cloudfront.tf`: `aliases` y `viewer_certificate` con el cert de ACM.
- Registros creados manualmente en Namify:
  - 2 CNAME de validación de ACM (ver output `acm_validation_records`).
  - `www` → CNAME → dominio de CloudFront (ver output `dns_target_cloudfront`).

### Pendiente: apex `juanhoyos.tech`

El apex **no está resuelto todavía**, por limitaciones del DNS de Namify:

- Namify **no permite** registros ALIAS/ANAME en la raíz (necesarios para apuntar
  el apex a CloudFront, ya que el DNS clásico no admite CNAME en el apex).
- El **Domain Forwarding** de Namify (para redirigir `juanhoyos.tech` → `www`)
  estaba fallando al momento de configurar.

Por decisión del proyecto, **no se cambian los nameservers** ni se migra el DNS a
Route 53 por ahora. CloudFront ya está preparado para servir el apex (está en los
`aliases` y el certificado lo cubre); solo falta la parte de DNS.

Opciones para resolverlo más adelante (cualquiera funciona, sin tocar Terraform):

1. **Domain Forwarding en Namify** (cuando funcione): redirigir
   `juanhoyos.tech` → `https://www.juanhoyos.tech` (301).
2. **Registro ALIAS/ANAME** en el apex → dominio de CloudFront, si Namify lo
   habilita en el futuro.
3. **Migrar el DNS a Route 53** (~$0.50/mes): cambiar los nameservers en Namify y
   crear un registro ALIAS del apex a CloudFront. Es la solución más robusta para
   el apex, pero implica cambiar los nameservers.

No hace falta rehacer nada de la infraestructura para el apex: es puramente un
registro DNS en el proveedor.

### Desactivar el dominio personalizado (rollback)

Si necesitaras volver a servir solo por `*.cloudfront.net`, aplica con
`-var enable_custom_domain=false`. Eso quita los aliases y vuelve al certificado
por defecto de CloudFront (el certificado ACM se conservaría hasta un destroy).

---

## Contador de visitas de los artículos (`views.tf`)

```text
Navegador ──GET/POST /api/views/<slug>──▶ CloudFront ──OAC (SigV4)──▶ Lambda Function URL ──▶ DynamoDB
```

- **API en el mismo dominio** (`/api/*` es un comportamiento de CloudFront sin caché), así que no hay CORS.
- **Function URL con `AWS_IAM`**: solo CloudFront puede invocarla (OAC); llamarla directamente devuelve 403.
- `GET /api/views/<slug>` lee el total; `POST` suma 1. El navegador hace POST como máximo una vez cada
  24 h por artículo (`localStorage`); las versiones `/en` y `/de` suman al mismo total.
- No suman los bots (User-Agent) ni los slugs de artículos que no existen publicados en el sitio.
- No se guardan IPs ni cookies. Tabla DynamoDB bajo demanda con `deletion_protection_enabled`.
- Código: `lambda/views/index.mjs` (Node.js 22, arm64, sin dependencias: usa el AWS SDK del runtime).

Consultar los totales:

```bash
aws dynamodb scan --table-name juanhoyos-portfolio-article-views \
  --query 'Items[].{slug:slug.S,views:views.N}' --output table
```
