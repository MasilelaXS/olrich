export const schools = {
  it: 'Information Technology and Data Science',
  business: 'Economics and Management Science',
} as const

export type School = keyof typeof schools
export const schoolKeys: School[] = ['it', 'business']

export const routes = {
  qualifications: 'Occupational qualifications',
  skills: 'Skills programmes',
  certifications: 'International professional certifications',
} as const

type LevelledStudy = {
  type: 'skills' | 'qualifications'
  id: string
  level: number
  months: number
  credits: number
  entry: string
}

export type Programme = {
  slug: string
  image: string
  school: School
  name: string
  description: string
  careers?: string
} & (LevelledStudy | { type: 'certifications' })

export const programmes: Programme[] = [
  {
    school: 'it',
    type: 'qualifications',
    name: 'Cloud Administrator',
    slug: 'cloud-administrator',
    image: 'cloud',
    id: '118699',
    level: 4,
    credits: 149,
    months: 18,
    entry: 'NQF Level 3 qualification',
    description:
      'Learn to monitor, maintain and troubleshoot cloud resources and networks, support service delivery and apply security protocols.',
    careers: 'Cloud Specialist, Cloud Engineer, Cloud Architect and cloud management roles.',
  },
  {
    school: 'it',
    type: 'qualifications',
    name: 'Internet-of-Things Developer',
    slug: 'internet-of-things-developer',
    image: 'iot',
    id: '119262',
    level: 4,
    credits: 141,
    months: 18,
    entry: 'NQF Level 3 qualification',
    description:
      'Learn to coordinate IoT devices, sensors, actuators and networks, from data collection and cloud storage to delivery for decision-making.',
    careers:
      'IoT Systems Administrator, IoT Practitioner, IoT / Cloud Software Developer, IoT Infrastructure Architect.',
  },
  {
    school: 'it',
    type: 'qualifications',
    name: 'Computer Technician',
    slug: 'computer-technician',
    image: 'technician',
    id: '101408',
    level: 5,
    credits: 282,
    months: 24,
    entry: 'NQF Level 4',
    description:
      'Learn to install, upgrade and troubleshoot computer hardware and software, configure networks, and format and partition hard drives.',
    careers:
      'Computer or Network Support Technician, Systems Administrator, Project Manager and related ICT or telecommunications roles.',
  },
  {
    school: 'it',
    type: 'qualifications',
    name: 'Data Science Practitioner',
    slug: 'data-science-practitioner',
    image: 'data',
    id: '118708',
    level: 5,
    credits: 185,
    months: 18,
    entry: 'NQF Level 4 qualification with Mathematics',
    description:
      'Learn to collect, prepare and analyse structured and unstructured data, identify trends and present analytical reports using a programming language.',
    careers:
      'Data Analyst Assistant, Junior Data Analyst, Data Miner, Data Modeller, Data Custodian, Management Information Analyst.',
  },
  {
    school: 'business',
    type: 'qualifications',
    name: 'Project Manager',
    slug: 'project-manager',
    image: 'projects',
    id: '101869',
    level: 5,
    credits: 240,
    months: 24,
    entry: 'NQF Level 4',
    description:
      'Learn to plan and coordinate projects, budgets, resources, risks and stakeholder communication.',
    careers: 'Project Coordinator, Project Administrator, Junior Project Manager.',
  },
  {
    school: 'it',
    type: 'qualifications',
    name: 'Software Developer',
    slug: 'software-developer',
    image: 'software',
    id: '118707',
    level: 5,
    credits: 220,
    months: 24,
    entry: 'NQF Level 4 qualification',
    description:
      'Learn to develop, test, implement and maintain software applications that meet client, functional and technical requirements.',
    careers:
      'Applications Developer, ICT Programmer, Front-End Developer, Back-End Developer, Full-Stack Developer.',
  },
  {
    school: 'business',
    type: 'skills',
    name: 'New Venture Creation',
    slug: 'new-venture-creation',
    image: 'venture',
    id: 'SP-210401',
    level: 2,
    credits: 32,
    months: 1,
    entry: 'NQF Level 1',
    description:
      'Learn to evaluate a business idea, plan a venture, market products and manage finances.',
    careers: 'Entrepreneur, Small Business Owner, Self-Employed Service Provider.',
  },
  {
    school: 'it',
    type: 'skills',
    name: 'Basic End User Computing',
    slug: 'basic-end-user-computing',
    image: 'basic',
    id: 'SP-240201',
    level: 3,
    credits: 30,
    months: 1,
    entry: 'NQF Level 2',
    description:
      'Build essential computer skills for documents, spreadsheets, presentations, email and internet use.',
    careers: 'Office Assistant, Data Capture Clerk, Receptionist.',
  },
  {
    school: 'it',
    type: 'skills',
    name: 'HTML Programmer',
    slug: 'html-programmer',
    image: 'html',
    id: 'SP-230372',
    level: 4,
    credits: 60,
    months: 3,
    entry: 'NQF Level 3 with Mathematical Literacy and English',
    description: 'Learn to create web pages with HTML, CSS and front-end development principles.',
    careers: 'Junior Web Designer, Web Development Assistant.',
  },
  {
    school: 'it',
    type: 'skills',
    name: 'Intermediate End User Computing',
    slug: 'intermediate-end-user-computing',
    image: 'classroom-720',
    id: 'SP-240202',
    level: 4,
    credits: 20,
    months: 1,
    entry: 'NQF Level 3 with basic computing skills',
    description:
      'Build professional skills in document preparation, spreadsheets, presentations and digital collaboration.',
    careers: 'Administrative Clerk, Office Administrator, Reporting Assistant.',
  },
  {
    school: 'it',
    type: 'skills',
    name: 'Python Programmer',
    slug: 'python-programmer',
    image: 'python',
    id: 'SP-230375',
    level: 4,
    credits: 60,
    months: 3,
    entry: 'NQF Level 3 with Mathematical Literacy and English',
    description:
      'Learn Python programming, data structures, programming logic and basic automation.',
    careers: 'Junior Python Programmer, Automation Assistant.',
  },
  {
    school: 'it',
    type: 'skills',
    name: 'Advanced End User Computing',
    slug: 'advanced-end-user-computing',
    image: 'advanced',
    id: 'SP-240203',
    level: 5,
    credits: 20,
    months: 1,
    entry: 'NQF Level 4 intermediate end-user computing skills',
    description:
      'Develop advanced spreadsheet, data management, reporting and digital productivity skills.',
    careers: 'Reporting Assistant, Administrative Coordinator, Data Management Assistant.',
  },
  {
    school: 'it',
    type: 'certifications',
    name: 'ICDL – International Certification of Digital Literacy',
    slug: 'icdl',
    image: 'learner-640',
    description:
      'Build digital skills in common computer applications, including Computer Essentials, Word Processing and IT Security. Take tests in modules relevant to your educational or professional needs to create your ICDL Profile.',
  },
  {
    school: 'it',
    type: 'certifications',
    name: 'CompTIA – International IT Certifications',
    slug: 'comptia',
    image: 'network',
    description:
      'Professional IT certifications covering IT support, networking and cybersecurity. Certification depends on your experience, preparation and chosen pathway.',
    careers: 'IT support, network support and cybersecurity support.',
  },
]

function normalise(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function findProgrammes(query: string, school: string) {
  const words = normalise(query).split(' ')
  return programmes.filter((p) => {
    if (school && p.school !== school) return false
    const id = p.type === 'certifications' ? '' : p.id
    const content = normalise([p.name, id, p.description, p.careers].join(' '))
    return words.every((word) => content.includes(word))
  })
}

export function availableLevels(school: string, type: string) {
  return [
    ...new Set(
      programmes.flatMap((p) =>
        p.type === 'certifications' || (school && p.school !== school) || (type && p.type !== type)
          ? []
          : [p.level],
      ),
    ),
  ].sort((a, b) => a - b)
}
export const levels = availableLevels('', '')
