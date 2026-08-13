export type Project = {
  slug: string
  title: string
  category: string
  year: string
  description: string
  image: string
  color: string
  services: string[]
}

export const projects: Project[] = [
  { slug: 'kinetic-type', title: 'Kinetic Type', category: 'Visual identity / Motion', year: '2024', description: 'A moving identity for a cultural platform exploring where music, image and people collide.', image: '/project-kinetic.png', color: 'red', services: ['Art direction', 'Identity system', 'Motion direction'] },
  { slug: 'ritual-objects', title: 'Ritual Objects', category: 'Brand world / Packaging', year: '2024', description: 'A tactile identity for a considered collection of everyday rituals.', image: '/project-ritual.png', color: 'ink', services: ['Strategy', 'Packaging', 'Campaign direction'] },
  { slug: 'field-notes', title: 'Field Notes', category: 'Editorial / Digital', year: '2023', description: 'An editorial platform making room for slower, sharper conversations about culture.', image: '/project-kinetic.png', color: 'sand', services: ['Editorial design', 'Digital experience', 'Photography direction'] },
]

export const services = ['Brand strategy', 'Visual identity', 'Digital experiences', 'Art direction', 'Motion & image']

export const process = [
  ['01', 'Listen', 'Start with the questions underneath the brief.'],
  ['02', 'Make', 'Turn the thinking into a clear, flexible visual language.'],
  ['03', 'Move', 'Build the pieces and make sure the system works in the wild.'],
]

export const profile = {
  name: 'Dipeesh007.',
  role: 'Independent visual designer',
  location: 'Based in Pokhara / Working globally',
  email: 'dipeshfitness74@gmail.com',
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
