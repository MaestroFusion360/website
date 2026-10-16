import { projects } from '#lib/data/projects.ts';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'MaestroFusion360',
  url: 'https://maestrofusion360.github.io/website/',
  sameAs: ['https://www.youtube.com/@MaestroFusion360', 'https://t.me/MaestroFusion360'],
  jobTitle: 'CNC Software Engineer',
  description: 'Fusion 360 Developer specializing in G-code automation.',
  image: 'https://maestrofusion360.github.io/website/assets/icon-192.png'
};

const projectsSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'MaestroFusion360 Projects',
  itemListElement: projects.map((project, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: project.en.title,
    url: project.link,
    description: project.en.description
  }))
};

function jsonLd(data: unknown): string {
  const json = JSON.stringify(data).replaceAll('<', '\u003c');
  return '<script type="application/ld+json">' + json + '</script>';
}

export const personSchemaTag = jsonLd(personSchema);
export const projectsSchemaTag = jsonLd(projectsSchema);
