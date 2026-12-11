import { defineCollection, z } from 'astro:content';

// Artículos / Publicaciones (.md o .mdx)
const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    // Título para buscadores (<title>), si el H1 no sirve para eso (idioma, longitud).
    seoTitle: z.string().optional(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Imagen para Open Graph / Twitter (1200×630), relativa a public/.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    externalUrl: z.string().url().optional(),
  }),
});

// Proyectos y Arquitecturas (.md con frontmatter)
const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    diagram: z.string().optional(),
    liveUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    category: z.enum(['community', 'ai', 'cloud']),
  }),
});

// Certificaciones (.yaml)
const certifications = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    // Categoría para el filtro del listado (AWS, Google Cloud, Linux Foundation, etc.)
    category: z.string(),
    date: z.string(),
    credentialUrl: z.string().url().optional(),
    credentialId: z.string().optional(),
    // Imagen de la insignia (badge) de Credly.
    badgeImage: z.string().optional(),
    logo: z.string().optional(),
    description: z.string().optional(),
  }),
});

// Texto traducible a los 3 idiomas (es obligatorio, en/de opcionales con fallback a es).
const i18nText = z.object({
  es: z.string(),
  en: z.string().optional(),
  de: z.string().optional(),
});

// Charlas y Ponencias (.yaml con contenido multiidioma)
const talks = defineCollection({
  type: 'data',
  schema: z.object({
    // Título, resumen y cuerpo (markdown) traducibles.
    title: i18nText,
    summary: i18nText.optional(),
    body: i18nText.optional(),
    // El speaker por defecto es Juan Manuel Hoyos Contreras, pero se puede sobreescribir.
    speaker: z.string().default('Juan Manuel Hoyos Contreras'),
    // Nombres propios (evento, lugar) se mantienen universales.
    event: z.string(),
    date: z.coerce.date(),
    location: z.string().optional(),
    slidesUrl: z.string().url().optional(),
    videoUrl: z.string().url().optional(),
    // Carpeta con las fotografías del evento dentro de public/charlas/.
    photosFolder: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Repositorios Destacados (.yaml)
const repositories = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    description: z.string(),
    url: z.string().url(),
    language: z.string(),
    stars: z.number().default(0),
    topics: z.array(z.string()).default([]),
  }),
});

export const collections = {
  articles,
  projects,
  certifications,
  talks,
  repositories,
};
