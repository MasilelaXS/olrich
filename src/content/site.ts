import { policies, type Policy } from './policies'
import { programmes, schools, schoolKeys, type School, type Programme } from './programmes'

export const banners = {
  about: 'seminar',
  admissions: 'consultation',
  faq: 'tutoring',
  contact: 'projects',
  programmes: 'advanced',
} as const

export const schoolInfo = {
  it: {
    slug: 'information-technology-and-data-science',
    image: 'software',
    banner: 'lab',
    intro:
      'Study computer basics, programming, hardware, cloud administration or data science.',
  },
  business: {
    slug: 'economics-and-management-science',
    image: 'venture',
    banner: 'workshop',
    intro:
      'Compare New Venture Creation and Project Manager by entry level, duration and career options.',
  },
}
export const pathFor = (p: Programme) => '/programmes/' + p.slug + '/'
export const schoolPath = (s: School) => '/schools/' + schoolInfo[s].slug + '/'
export const contactPath = (p: Programme) => '/contact/?programme=' + p.slug + '#enquire'
export const basePath = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'
export const asset = (path: string) => import.meta.env.BASE_URL + path
export const photo = (key: string) => asset('assets/images/' + key + '.webp')
export const duration = (p: Programme) =>
  p.type === 'certifications'
    ? 'Ask admissions'
    : p.months + (p.months === 1 ? ' month' : ' months')
type Route =
  | { kind: 'policy'; policy: Policy }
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
    image: banners.about,
    path: '/about/',
    title: 'About Olrich Academy',
    description:
      'Explore the history, mission, values and institutional recognition of Olrich Academy.',
  },
  {
    kind: 'programmes',
    image: banners.programmes,
    path: '/programmes/',
    title: 'Explore programmes',
    description:
      'Search and compare study options by school, programme type and NQF level. Check entry requirements, credits and minimum duration.',
  },
  {
    kind: 'admissions',
    image: banners.admissions,
    path: '/admissions/',
    title: 'Admissions',
    description:
      'Find out how to choose a programme, check entry requirements and contact Olrich Academy about fees and upcoming intakes.',
  },
  {
    kind: 'contact',
    image: banners.contact,
    path: '/contact/',
    title: 'Contact us',
    description:
      'Reach Olrich Academy in Groblersdal and send a programme enquiry by email or WhatsApp.',
  },
  {
    kind: 'faq',
    image: banners.faq,
    path: '/faq/',
    title: 'Frequently asked questions',
    description:
      'Answers to common questions about programme types, study duration, entry requirements, fees and admissions.',
  },
  ...policies.map(policy => ({
    kind: 'policy' as const, policy, path: policy.path, title: policy.title, description: policy.description,
  })),
  ...schoolKeys.map((s) => ({
    kind: 'school' as const,
    school: s,
    path: schoolPath(s),
    title: 'School of ' + schools[s],
    description: schoolInfo[s].intro,
    image: schoolInfo[s].banner,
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
export const programmeLabels = {
  qualifications: 'Occupational qualification',
  skills: 'Skills programme',
  certifications: 'Professional certification',
}
