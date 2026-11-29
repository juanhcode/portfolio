// Contador de visitas de los artículos.
//
// Se expone detrás de CloudFront en el mismo dominio del sitio:
//   GET  /api/views/<slug>  → { slug, views }          (solo lectura)
//   POST /api/views/<slug>  → { slug, views }          (suma 1 y devuelve el total)
//
// - El slug es el del artículo en español; las versiones /en y /de suman al mismo total.
// - Un slug solo se crea en la tabla si la página del artículo existe en el sitio,
//   así nadie puede llenar la tabla con slugs inventados.
// - Las peticiones de bots (por User-Agent) no suman.
// - No se guardan IPs, cookies ni ningún dato del visitante.
import { DynamoDBClient, GetItemCommand, UpdateItemCommand } from '@aws-sdk/client-dynamodb';

const db = new DynamoDBClient({});
const TABLE = process.env.TABLE_NAME;
const SITE_URL = process.env.SITE_URL; // p. ej. https://www.juanhoyos.tech

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|lighthouse|headless|pingdom|uptime|monitor|curl|wget|python|go-http|java\/|okhttp|axios|node-fetch|scrapy/i;

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  body: JSON.stringify(body),
});

async function readViews(slug) {
  const res = await db.send(new GetItemCommand({
    TableName: TABLE,
    Key: { slug: { S: slug } },
    ProjectionExpression: '#v',
    ExpressionAttributeNames: { '#v': 'views' },
  }));
  return res.Item ? Number(res.Item.views.N) : 0;
}

async function increment(slug, allowCreate) {
  const res = await db.send(new UpdateItemCommand({
    TableName: TABLE,
    Key: { slug: { S: slug } },
    UpdateExpression: 'ADD #v :one SET updatedAt = :now',
    ...(allowCreate ? {} : { ConditionExpression: 'attribute_exists(slug)' }),
    ExpressionAttributeNames: { '#v': 'views' },
    ExpressionAttributeValues: { ':one': { N: '1' }, ':now': { S: new Date().toISOString() } },
    ReturnValues: 'UPDATED_NEW',
  }));
  return Number(res.Attributes.views.N);
}

// Comprueba que el artículo exista publicado antes de crear su contador.
async function articleExists(slug) {
  try {
    const res = await fetch(`${SITE_URL}/articles/${slug}/`, { method: 'HEAD', redirect: 'manual' });
    return res.status === 200;
  } catch {
    return false;
  }
}

export async function handler(event) {
  const method = event.requestContext?.http?.method ?? 'GET';
  const match = (event.rawPath ?? '').match(/^\/api\/views\/([^/]+)\/?$/);
  const slug = match?.[1];

  if (!slug || slug.length > 120 || !SLUG.test(slug)) return json(400, { error: 'invalid slug' });

  try {
    if (method === 'GET') return json(200, { slug, views: await readViews(slug) });
    if (method !== 'POST') return json(405, { error: 'method not allowed' });

    const ua = event.headers?.['user-agent'] ?? '';
    if (!ua || BOT.test(ua)) return json(200, { slug, views: await readViews(slug) });

    try {
      return json(200, { slug, views: await increment(slug, false) });
    } catch (err) {
      if (err.name !== 'ConditionalCheckFailedException') throw err;
      // Primera visita de este slug: solo se crea si el artículo existe.
      if (!(await articleExists(slug))) return json(422, { error: 'unknown article' });
      return json(200, { slug, views: await increment(slug, true) });
    }
  } catch (err) {
    console.error(err);
    return json(500, { error: 'internal error' });
  }
}
