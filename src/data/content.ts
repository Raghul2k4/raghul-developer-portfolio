/**
 * Single source of truth for all portfolio content.
 * Project selection (Dec 2026 redesign): curated from the 42 public repos at
 * github.com/Raghul2k4 — only repos with a substantive README/architecture or
 * a live deployment are shown. Descriptions below paraphrase each repo's own
 * README; tutorial clones, empty repos and private repos are excluded.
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
  summary:
    "I'm Rakul R, a freelance AI & web developer in Nazareth building applications with LLMs, retrieval systems, backend engineering, and intelligent automation.",
  current: {
    title: 'AI Developer Intern',
    company: 'Entrans Technologies',
    shortCompany: 'Entrans',
    duration: '5 months',
  },
  availability: 'Open to opportunities — 2026',
  github: 'https://github.com/Raghul2k4',
  linkedin: null as string | null,
} as const

export const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

export type ProjectCategory = 'ai' | 'saas' | 'mobile' | 'web'

export type ProjectVisualKind =
  | 'agents'
  | 'rag'
  | 'analytics'
  | 'desktop'
  | 'gym'
  | 'chat'
  | 'mobile-attend'
  | 'mobile-needs'
  | 'venue'
  | 'hotel'

export type Project = {
  id: string
  name: string
  category: ProjectCategory
  categoryLabel: string
  visual: ProjectVisualKind
  tagline: string
  problem: string
  built: string
  approach: string[]
  stack: string[]
  links: { label: string; href: string; note?: string }[]
  note?: string
}

const gh = (repo: string) => `https://github.com/Raghul2k4/${repo}`

export const featuredProject: Project = {
  id: 'multi-agent-command-center',
  name: 'Multi-Agent Command Center',
  category: 'ai',
  categoryLabel: 'AI Engineering — Featured',
  visual: 'agents',
  tagline: 'One chief agent plans, specialists propose, nothing ships unreviewed',
  problem:
    'A single agent asked to do everything at once drops steps, skips review, and acts before anyone checks its work. Long jobs need planning, parallel specialists, and a hard gate before anything is written.',
  built:
    'A local-first multi-agent engine: one Chief agent plans the work, dispatches it to specialist worker agents, reviews every proposal, and synthesizes the final answer. Slices 1–9 are implemented and verified — an async Chief/worker engine with dependency-aware scheduling, validated JSON contracts on every model call, a FastAPI surface for runs and event replay, provider adapters for OpenRouter and Kilo behind one protocol, and governance where only the commit service writes, only after approvals are recorded.',
  approach: [
    'The Chief breaks a goal into dependent tasks and dispatches them to specialist workers under bounded concurrency.',
    'Workers return proposals under validated output contracts — one bounded repair round if the shape is wrong.',
    'The Chief reviews each proposal: accept, request a revision, or reject. Workers propose; only the commit service writes.',
    'A versioned event bus streams every run, so the whole decision trail can be replayed and audited.',
  ],
  stack: ['Python', 'FastAPI', 'Async agent engine', 'OpenRouter', 'JSON contracts', 'Event bus'],
  links: [{ label: 'Source on GitHub', href: gh('multi-agent-command-center') }],
  note: 'Runs locally by design — the full engine, living plan and audit trail are in the repo.',
}

export const featuredPipeline = [
  { label: 'Chief plans', detail: 'Goal broken into dependent tasks' },
  { label: 'Workers dispatched', detail: 'Specialists run in parallel' },
  { label: 'Proposals returned', detail: 'Validated JSON, one repair round' },
  { label: 'Chief reviews', detail: 'Accept, revise, or reject' },
  { label: 'Answer synthesized', detail: 'Only approved work is written' },
] as const

/** Back-compat alias used by older imports. */
export const ragPipeline = featuredPipeline

export const projects: Project[] = [
  {
    id: 'rag-chatbot',
    name: 'RAG Chatbot',
    category: 'ai',
    categoryLabel: 'AI — Retrieval',
    visual: 'rag',
    tagline: 'Answers only from your documents',
    problem:
      'Chatbots happily answer from memory and hallucinate with confidence. If the answer is not in your documents, it should not be invented.',
    built:
      'Upload PDFs or paste text, then ask questions that are answered only from those documents. Text is split into overlapping token windows, embedded, and stored in a persisted ChromaDB vector store; the top-K chunks are retrieved and streamed back through an OpenAI-compatible LLM endpoint.',
    approach: [
      'Chunking with overlapping tiktoken windows so no answer falls between two splits.',
      'Embeddings run fully offline (all-MiniLM via ONNX) — no PyTorch required.',
      'Persisted vector store, so uploaded knowledge survives restarts.',
    ],
    stack: ['Python', 'Streamlit', 'ChromaDB', 'Embeddings', 'OpenRouter LLM'],
    links: [{ label: 'Source on GitHub', href: gh('rag-chatbot') }],
  },
  {
    id: 'ai-customer-assist',
    name: 'AI Customer Assist',
    category: 'ai',
    categoryLabel: 'AI — Customer Intelligence',
    visual: 'analytics',
    tagline: 'Analytics, lead priority and an AI assistant in one dashboard',
    problem:
      'Customer records sit in a database while the useful questions — who matters most, what changed, why — go unanswered until someone exports a spreadsheet.',
    built:
      'An AI-powered customer intelligence platform: a FastAPI backend reads MongoDB records and serves a React dashboard with customer analytics, lead prioritization, and an AI assistant that answers business questions using only the relevant customer data. The architecture is modular, so new sources can be added as services without rewriting analytics or AI logic.',
    approach: [
      'MongoDB is the data layer today; Salesforce and HubSpot are planned as drop-in services.',
      'FastAPI + Pydantic keeps the API predictable for the dashboard to consume.',
      'The assistant is scoped to retrieved customer data, not general knowledge.',
    ],
    stack: ['FastAPI', 'React', 'MongoDB', 'Recharts', 'LLM API'],
    links: [{ label: 'Source on GitHub', href: gh('ai-customer-assist') }],
  },
  {
    id: 'personal-agent',
    name: 'Personal Agent',
    category: 'ai',
    categoryLabel: 'AI — Desktop Companion',
    visual: 'desktop',
    tagline: 'A permission-controlled AI operator for Windows',
    problem:
      'A helpful agent that can touch files, tools and calendars also needs brakes: explicit permissions, memory it can explain, and a way to stop it.',
    built:
      'A Windows-first desktop AI companion at its final roadmap slice: a LangGraph agent with permission-controlled tools, memory, MCP integrations, voice, calendar and automations, a Flutter mobile companion, and a Windows installer that bundles the Python runtime. The native shell is Tauri.',
    approach: [
      'Tools are permission-controlled — the agent asks before it acts.',
      'Memory and automations live alongside a mobile companion app.',
      'Ships as a real installer with the runtime bundled, not just a repo to clone.',
    ],
    stack: ['LangGraph', 'Python', 'Tauri', 'Flutter', 'MCP', 'Voice'],
    links: [{ label: 'Source on GitHub', href: gh('personal-agent') }],
  },
  {
    id: 'gymflow-saas',
    name: 'GymFlow SaaS',
    category: 'saas',
    categoryLabel: 'SaaS Platform',
    visual: 'gym',
    tagline: 'One backend, five apps, strict per-gym isolation',
    problem:
      'A gym platform serves the platform owner, gym admins, staff and members at once — and every record must stay inside its own gym. One leaked row is a breach, not a bug.',
    built:
      'A multi-tenant Gym Management SaaS: one Node/Express backend serves five client apps (super-admin web, admin web, admin mobile, customer web, customer mobile) with every record scoped by gymId. Includes the full gym lifecycle (register → approval → active), argon2 + JWT auth with a single-session rule, signed-QR attendance validated server-side, and Razorpay payments.',
    approach: [
      'Tenant isolation by construction: queries are scoped by gymId everywhere.',
      'Roles are enforced server-side — superAdmin, admin, customer.',
      'Security baked in: Helmet, CORS, rate-limited login, Zod validation.',
    ],
    stack: ['Node.js', 'Express 5', 'MongoDB', 'React 19', 'React Native', 'Razorpay'],
    links: [{ label: 'Source on GitHub', href: gh('gymflow-saas') }],
    note: 'v1.0 — runs end-to-end locally; no public demo is linked yet.',
  },
  {
    id: 'chatify',
    name: 'Chatify',
    category: 'saas',
    categoryLabel: 'Real-Time Product',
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
        note: 'Free-tier Render instance — it sleeps and may take a moment to wake.',
      },
      { label: 'Source on GitHub', href: gh('chatify') },
    ],
  },
  {
    id: 'attendly',
    name: 'Attendly',
    category: 'mobile',
    categoryLabel: 'Mobile — Flutter + Supabase',
    visual: 'mobile-attend',
    tagline: 'Premium attendance tracking for small business teams',
    problem:
      'Small teams track attendance in notebooks and spreadsheets. Owners need proof of who was where; employees need a punch-in that takes two seconds.',
    built:
      'A Flutter Android app over Supabase (Postgres + Auth + Row Level Security) with an owner app and an employee app in one build. Owners configure workplaces and geofences; employees punch in with the app button or by scanning the workplace QR — every punch is validated server-side for membership, geofence, state, idempotency and rate limits. The free plan (15 employees) is enforced in Postgres, not in the UI.',
    approach: [
      'Row Level Security in Postgres is the real access control, not hidden buttons.',
      'Geofence and QR methods are both validated on the server before a punch counts.',
      'Riverpod + GoRouter keep one build serving both owner and employee apps.',
    ],
    stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Riverpod', 'GoRouter'],
    links: [{ label: 'Source on GitHub', href: gh('attendly') }],
  },
  {
    id: 'needs',
    name: 'NEEDS — Community Platform',
    category: 'mobile',
    categoryLabel: 'Mobile — Flutter + Firebase',
    visual: 'mobile-needs',
    tagline: 'Ask for help nearby. No money changes hands.',
    problem:
      'Asking for something you need temporarily can feel embarrassing, and helping usually means spending money. A campus or neighbourhood still needs a way to lend, share and offer skills.',
    built:
      'A community-first Flutter app built for one campus or neighbourhood at a time: people post what they need temporarily — a shirt for tomorrow, a book, a tool, a ride — and neighbours offer to lend, give, share a space, or offer a skill. The loop is Ask → Discover → Offer → Connect → Complete, with in-app chat and reputation on both sides. The first milestone is 100 fulfilled requests, not 10,000 users.',
    approach: [
      'No buying, no selling: pure mutual assistance, money never enters the flow.',
      'Discovery through a community feed and a nearby map.',
      'Reputation earned on both sides when a request is fulfilled.',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Maps', 'In-app chat'],
    links: [{ label: 'Source on GitHub', href: gh('needs') }],
  },
  {
    id: 'jdgrandhall',
    name: 'JD Grand Hall',
    category: 'web',
    categoryLabel: 'Freelance — Website',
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
    categoryLabel: 'Freelance — Website',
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
  { id: 'saas', label: 'SaaS & real-time' },
  { id: 'mobile', label: 'Mobile apps' },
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
    title: 'AI & Agent Systems',
    description: 'Getting models to answer from evidence — and agents to act under review.',
    skills: [
      'LLM integration',
      'RAG & vector search',
      'Multi-agent orchestration',
      'Prompt design',
      'LangGraph agents',
      'AI workflow automation',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Services that are predictable to call and easy to debug.',
    skills: [
      'FastAPI (Python)',
      'Node.js / Express',
      'REST API development',
      'JWT authentication',
      'Real-time communication',
      'Supabase & Firebase',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Interfaces built on top of the systems they expose.',
    skills: ['React 19', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    description: 'One codebase, real devices, server-validated actions.',
    skills: ['Flutter & Dart', 'React Native (Expo)', 'Riverpod', 'GoRouter', 'Maps & QR'],
  },
  {
    id: 'tools',
    title: 'Databases & Developer Tools',
    description: 'The everyday layer: storage, versioning, requests, review.',
    skills: ['PostgreSQL', 'MongoDB', 'Git & GitHub', 'VS Code', 'Postman'],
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

/** Verified live via the GitHub API on 30 Dec 2026 (42 public of 44 repos). */
export const githubSnapshot = {
  repositories: 42,
  languages: ['JavaScript', 'Dart', 'Python', 'TypeScript'],
  captured: 'GitHub snapshot, Dec 2026',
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
    body: 'Forty-two public repositories — multi-agent engines to Flutter apps. Every project is a rep, every rep compounds.',
  },
] as const
