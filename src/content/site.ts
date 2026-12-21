import { programmes, schools, schoolKeys, type School, type Programme } from './programmes'

export const schoolInfo = {
  it: {
    slug: 'information-technology-and-data-science',
    image: 'software',
    intro:
      'Start with everyday computer skills or specialise in programming, cloud infrastructure, hardware and data analysis.',
  },
  business: {
    slug: 'economics-and-management-science',
    image: 'venture',
    intro:
      'Learn to turn a business idea into a plan, or develop the skills to lead a project from its first budget to delivery.',
  },
}
export const pathFor = (p: Programme) => '/programmes/' + p.slug + '/'
export const schoolPath = (s: School) => '/schools/' + schoolInfo[s].slug + '/'
export const contactPath = (p: Programme) => '/contact/?programme=' + p.slug + '#enquire'
export const photo = (key: string) => '/assets/images/' + key + '.webp'
export const duration = (p: Programme) =>
  p.type === 'certifications'
    ? 'Ask admissions'
    : p.months + (p.months === 1 ? ' month' : ' months')
export const routeText = {
  qualifications:
    'Prepare for an occupation with a structured qualification in a technical or management field.',
  skills:
    'Focus on a practical skill, from working with spreadsheets to writing your first Python programme.',
  certifications:
    'Explore ICDL modules and CompTIA certification pathways for digital literacy and IT careers.',
}
type Route =
  | { kind: 'home' | 'about' | 'programmes' | 'admissions' | 'contact' | 'faq' | 'missing' }
  | { kind: 'school'; school: School }
  | { kind: 'course'; course: Programme }
export type Page = Route & { path: string; title: string; description: string; image?: string }
export const pages: Page[] = [
  {
    kind: 'home',
    path: '/',
    title: 'Your future starts here',
    description:
      'Find occupational qualifications, skills programmes and professional certifications at Olrich Academy in Groblersdal.',
  },
  {
    kind: 'about',
    path: '/about/',
    title: 'About Olrich Academy',
    description:
      'Explore the history, mission, values and institutional recognition of Olrich Academy.',
  },
  {
    kind: 'programmes',
    path: '/programmes/',
    title: 'Explore programmes',
    description:
      'Search and compare study options by school, programme type and NQF level. Check entry requirements, credits and minimum duration.',
  },
  {
    kind: 'admissions',
    path: '/admissions/',
    title: 'Admissions',
    description:
      'Find out how to choose a programme, check entry requirements and contact Olrich Academy about fees and upcoming intakes.',
  },
  {
    kind: 'contact',
    path: '/contact/',
    title: 'Contact us',
    description:
      'Reach Olrich Academy in Groblersdal and send a programme enquiry by email or WhatsApp.',
  },
  {
    kind: 'faq',
    path: '/faq/',
    title: 'Frequently asked questions',
    description:
      'Answers to common questions about programme types, study duration, entry requirements, fees and admissions.',
  },
  ...schoolKeys.map((s) => ({
    kind: 'school' as const,
    school: s,
    path: schoolPath(s),
    title: 'School of ' + schools[s],
    description: schoolInfo[s].intro,
    image: schoolInfo[s].image,
  })),
  ...programmes.map((p) => ({
    kind: 'course' as const,
    course: p,
    path: pathFor(p),
    title: p.name,
    description: p.description,
    image: p.image,
  })),
]
export const missing: Page = {
  kind: 'missing',
  path: '/404.html',
  title: 'Page not found',
  description: 'Find programmes or return to the Olrich Academy homepage.',
}
export function pageFor(path: string) {
  const normalised = path.replace(/\/index\.html$/, '/').replace(/\/?$/, '/')
  return pages.find((p) => p.path === normalised) ?? missing
}
