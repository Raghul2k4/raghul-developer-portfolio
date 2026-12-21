/**
 * Single source of truth for all portfolio content.
 * Every fact here is traced to PORTFOLIO-CONTENT.md (resume, my_works.txt,
 * or the previous site's data files). Nothing is invented.
 */

export const profile = {
  name: 'Rakul R',
  role: 'AI Developer',
  location: 'Nazareth, Tamil Nadu, India',
  locationShort: 'Nazareth, Tamil Nadu',
  email: 'rameshraghul75@gmail.com',
  phoneDisplay: '+91 9514431620',
  phoneHref: '+919514431620',
  resumeHref: '/resume.pdf',
  /** Verbatim hero summary from the previous site's profile data. */
  summary:
    "I'm Rakul R, a freelance AI & web developer in Nazareth building applications with LLMs, retrieval systems, backend engineering, and intelligent automation.",
  current: {
    title: 'AI Developer Intern',
    company: 'Entrans Technologies',
    shortCompany: 'Entrans',
    duration: '5 months',
  },
  availability: 'Open to opportunities — 2026',
  // PLACEHOLDER: no verified GitHub/LinkedIn URL exists in the repo yet.
  // Set real URLs here and the header/hero/footer will render them.
  github: null as string | null,
  linkedin: null as string | null,
} as const

export const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

export type ProjectCategory = 'ai' | 'realtime' | 'web'

export type Project = {
  id: string
  name: string
  category: ProjectCategory
  categoryLabel: string
  visual: 'pipeline' | 'chat' | 'p2p' | 'crm' | 'venue' | 'hotel'
  tagline: string
  problem: string
  built: string
  approach: string[]
  stack: string[]
  links: { label: string; href: string; note?: string }[]
  note?: string
}

export const featuredProject: Project = {
  id: 'rag',
  name: 'Database Question-Answering Bot',
  category: 'ai',
  categoryLabel: 'AI Engineering · Featured',
  visual: 'pipeline',
  tagline: 'Retrieval-augmented answers over stored records',
  problem:
    'Questions asked about stored data were being answered from whatever the model remembered, which produced responses that read well but were not tied to the records.',
  built:
    'A question-answering workflow that retrieves relevant records from a database, passes them to an LLM as context, and returns an answer built from that evidence — served through a FastAPI backend.',
  approach: [
    'A question reaches a FastAPI endpoint and is cleaned up before retrieval.',
    'Relevant records are pulled from the database and assembled into a context block.',
    'The context and the question are sent to the LLM together, so the answer is generated from the retrieved evidence.',
    'Llama 3.1 8B was evaluated alongside other models on answer quality and response speed.',
  ],
  stack: ['Python', 'FastAPI', 'Database retrieval', 'Llama 3.1 8B', 'Prompt design'],
  links: [],
  note: 'No public demo or repository is linked for this project.',
}

export const ragPipeline = [
  { label: 'User query', detail: 'A question about stored records' },
  { label: 'Retrieval', detail: 'Relevant records pulled from the database' },
  { label: 'Context', detail: 'Evidence assembled into a prompt block' },
  { label: 'LLM', detail: 'Answered with the retrieved evidence in hand' },
  { label: 'Answer', detail: 'Built from records — not from memory' },
] as const

export const projects: Project[] = [
  {
    id: 'chatify',
    name: 'Chatify',
    category: 'realtime',
    categoryLabel: 'Real-time application',
    visual: 'chat',
    tagline: 'Live messaging with authenticated identities',
    problem:
      'A chat product only works if messages appear for everyone at once and identity cannot be faked by the client.',
    built:
      'A real-time messaging application with JWT authentication, live message updates, and user-presence indicators. Messages are pushed over Socket.IO rather than polled.',
    approach: [
      'JWT authentication guards the socket connection and the message routes.',
      'Socket.IO carries messages to every connected client as they are sent.',
      'Presence indicators show who is currently connected to the room.',
    ],
    stack: ['JavaScript', 'Socket.IO', 'JWT authentication', 'Real-time messaging'],
    links: [
      {
        label: 'Open live demo',
        href: 'https://chatify-buy5.onrender.com',
        note: 'Hosted on a free tier — the instance sleeps and can take a moment to wake.',
      },
    ],
  },
  {
    id: 'p2p',
    name: 'P2P Media Platform',
    category: 'realtime',
    categoryLabel: 'Peer-to-peer systems',
    visual: 'p2p',
    tagline: 'Direct media transfer with blockchain-based identity',
    problem:
      'Sending media through a central store adds a host in the middle of a transfer that could happen between two people, and the receiver still needs to trust who sent it.',
    built:
      'A peer-to-peer media-sharing platform with blockchain-based user authentication and frontend upload and download workflows.',
    approach: [
      'Blockchain-based authentication establishes the identity of each participant.',
      'Media upload and download run through the frontend workflow rather than a shared drive.',
      'Peers connect directly for the transfer itself.',
    ],
    stack: ['JavaScript', 'Peer-to-peer transfer', 'Blockchain-based auth', 'Upload / download flows'],
    links: [],
    note: 'Scoped as an exploration of peer transfer and identity — not presented as a fully decentralised, encrypted, or trustless system.',
  },
  {
    id: 'crm',
    name: 'CRM Automation with AI',
    category: 'ai',
    categoryLabel: 'AI automation',
    visual: 'crm',
    tagline: 'A model step inside a repetitive workflow',
    problem:
      'CRM workflows are full of repeated steps: something arrives, a record has to be understood, and then a follow-up action has to happen.',
    built:
      'An automation flow that takes a trigger, processes the incoming data, applies an AI step, and moves the workflow forward with an action.',
    approach: [
      'A trigger starts the flow when a new item arrives.',
      'The item is prepared and processed into a useful shape.',
      'An LLM step interprets the content and decides the next move.',
      'The resulting action is applied back to the workflow.',
    ],
    stack: ['Python', 'LLM integration', 'Workflow automation', 'API integration'],
    links: [],
    note: 'No public deployment is available for this project.',
  },
  {
    id: 'jdgrandhall',
    name: 'JD Grand Hall',
    category: 'web',
    categoryLabel: 'Freelance · Website',
    visual: 'venue',
    tagline: 'A luxury venue site for a marriage hall in Nazareth',
    problem:
      'A venue with strong facilities was being described through word of mouth. The site had to show the space, the amenities, and the scale of an event at a glance.',
    built:
      'A single-page marketing site with amenities, a gallery, testimonials, capacity details, and a prominent call flow for enquiries.',
    approach: [
      'Structured the page around the decision a family actually makes: space, facilities, and photos.',
      'Built an image-led gallery with a full-screen viewing flow.',
      'Kept the enquiry call to action reachable throughout the page.',
    ],
    stack: ['Website build', 'Responsive layout', 'Image gallery', 'Netlify deployment'],
    links: [{ label: 'Open live site', href: 'https://jdgrandhall.netlify.app/' }],
  },
  {
    id: 'saraswathi',
    name: 'Sri Saraswathi Hotel',
    category: 'web',
    categoryLabel: 'Freelance · Website',
    visual: 'hotel',
    tagline: 'A menu-first site for a local restaurant',
    problem:
      'Menus kept being shared as images and forwarded repeatedly. The site had to make the menu the first thing a customer sees.',
    built:
      'A menu-focused website with a light visual treatment built for quick reading on a phone.',
    approach: [
      'Led with the menu instead of a long brand introduction.',
      'Kept the layout simple enough to load fast on mobile data.',
      'Deployed on Netlify.',
    ],
    stack: ['Responsive layout', 'Menu presentation', 'Netlify deployment'],
    links: [{ label: 'Open live site', href: 'https://srisraswathihotel.netlify.app/' }],
  },
] as const

export const categoryFilters = [
  { id: 'all', label: 'All work' },
  { id: 'ai', label: 'AI systems' },
  { id: 'realtime', label: 'Real-time & P2P' },
  { id: 'web', label: 'Websites' },
] as const

export type SkillGroup = {
  id: string
  title: string
  description: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    title: 'AI & LLM Engineering',
    description: 'Getting a model to answer from evidence instead of memory.',
    skills: [
      'Generative AI fundamentals',
      'LLM integration',
      'RAG concepts',
      'Prompt design',
      'LLM question answering',
      'AI workflow automation',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Services that are predictable to call and easy to debug.',
    skills: [
      'FastAPI',
      'REST API development',
      'Database integration',
      'JWT authentication',
      'Real-time communication',
      'Frontend / backend integration',
    ],
  },
  {
    id: 'frontend',
    title: 'Programming & Frontend',
    description: 'Interfaces built on top of the systems they expose.',
    skills: ['Python', 'JavaScript', 'React.js'],
  },
  {
    id: 'tools',
    title: 'Databases & Developer Tools',
    description: 'The everyday layer: storage, versioning, requests, review.',
    skills: ['MongoDB', 'Git', 'GitHub', 'VS Code', 'Postman'],
  },
]

export const experiences = [
  {
    id: 'entrans',
    role: 'AI Developer Intern',
    company: 'Entrans Technologies',
    period: '5 months',
    badge: 'Current',
    current: true,
    summary: 'Currently working as an AI Developer Intern, five months in.',
    points: [] as string[],
  },
  {
    id: 'feathers',
    role: 'Software Development Intern',
    company: 'Feathers Software & Technology',
    location: 'Nagercoil, Tamil Nadu',
    period: null as string | null,
    badge: 'Internship',
    current: false,
    summary:
      'Worked inside a product team on web application features, connecting the interface to the services behind it.',
    points: [
      'Built and implemented REST API endpoints for web application features.',
      'Integrated frontend and backend services so data moved cleanly between the two.',
      'Contributed to performance and usability improvements on existing screens.',
      'Reviewed code with the team and applied practices for clean, maintainable changes.',
    ],
  },
] as const

export const education = {
  degree: 'B.E. Computer Science and Engineering',
  institution: 'Satyam College of Engineering and Technology',
  university: 'Anna University',
  location: 'Nagercoil, Tamil Nadu',
  period: '2022–2026',
  status: 'Expected 2026',
} as const

export const certification = {
  title: 'Python Certification',
  issuer: 'Kalvi Institution',
} as const

export const languages = ['Tamil (Native)', 'English (Fluent)'] as const

/** Supplied GitHub figures (my_works.txt, Oct 2026) — shown as a snapshot, not live data. */
export const githubSnapshot = {
  repositories: 26,
  stars: 1,
  languages: ['Dart', 'JavaScript', 'Python', 'HTML'],
  captured: 'GitHub profile snapshot, Oct 2026',
} as const

export const aboutPrinciples = [
  {
    title: 'Evidence over vibes',
    body: 'A model that answers from retrieved records beats one that answers from memory. Retrieval first, generation second.',
  },
  {
    title: 'Ship the boring parts well',
    body: 'Auth, APIs, schemas, deploys. Reliability is a feature — the demo only counts if it survives real usage.',
  },
  {
    title: 'Learn in public',
    body: 'Twenty-six public repositories, from RAG bots to Flutter apps. Every project is a rep, every rep compounds.',
  },
] as const
