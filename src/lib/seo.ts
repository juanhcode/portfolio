/** Datos estructurados (schema.org) compartidos por el sitio. */
export const SITE_URL = 'https://www.juanhoyos.tech';

export const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Juan Manuel Hoyos Contreras',
  alternateName: 'Juan Hoyos',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/profile.jpeg`,
  jobTitle: 'Backend & Cloud Engineer',
  knowsAbout: ['Amazon Web Services', 'Kubernetes', 'Amazon EKS', 'Terraform', 'DevOps', 'Cloud Architecture', 'Backend Development'],
  sameAs: [
    'https://www.linkedin.com/in/juanhcontreras/',
    'https://github.com/juanhcode',
    'https://dev.to/juanhcode',
  ],
};
