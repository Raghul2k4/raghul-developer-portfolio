export type NavItem = { id: string; label: string }

export const profile = {
  name: 'Rakul R',
  role: 'AI Developer',
  location: 'Nazareth, Tamil Nadu, India',
  locationShort: 'Nazareth, IN',
  email: 'rameshraghul75@gmail.com',
  phone: '+91 9514431620',
  phoneHref: '+919514431620',
  resumeHref: '/resume.pdf',
  summary:
    "I'm Rakul R, an AI Developer building applications with LLMs, retrieval systems, backend engineering, and intelligent automation.",
  availability: 'AI Developer Intern @ Entrans',
  current: {
    title: 'AI Developer Intern',
    company: 'Entrans Technologies',
    shortCompany: 'Entrans',
    duration: '5 months',
  },
  github: null,
  linkedin: null,
}

export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export type ExperienceEntry = {
  id: string
  role: string
  company: string
  location?: string
  period?: string
  badge: string
  current?: boolean
  summary: string
  points: string[]
}

export const experiences: ExperienceEntry[] = [
  {
    id: 'entrans',
    role: 'AI Developer Intern',
    company: 'Entrans Technologies',
    period: '5 months',
    badge: 'Current',
    current: true,
    summary: 'Currently working as an AI Developer Intern, five months in.',
    points: [],
  },
  {
    id: 'feathers',
    role: 'Software Development Intern',
    company: 'Feathers Software & Technology',
    location: 'Nagercoil, Tamil Nadu',
    badge: 'Internship',
    summary:
      'Worked inside a product team on web application features, connecting the interface to the services behind it.',
    points: [
      'Built and implemented REST API endpoints for web application features.',
      'Integrated frontend and backend services so data moved cleanly between the two.',
      'Contributed to performance and usability improvements on existing screens.',
      'Reviewed code with the team and applied practices for clean, maintainable changes.',
    ],
  },
]

export const education = {
  degree: 'B.E. Computer Science and Engineering',
  institution: 'Satyam College of Engineering and Technology',
  university: 'Anna University',
  location: 'Nagercoil, Tamil Nadu',
  period: '2022–2026',
  status: 'Expected 2026',
}

export const certification = {
  title: 'Python Certification',
  issuer: 'Kalvi Institution',
}

export const languages = ['Tamil (Native)', 'English (Fluent)']

export const githubSnapshot = {
  repositories: 26,
  stars: 1,
  languages: ['Dart', 'JavaScript', 'Python', 'HTML'],
  captured: 'GitHub profile snapshot, Oct 2026',
}
