export type ProjectLink = {
  label: string
  href: string
  note?: string
}

export type Project = {
  id: string
  name: string
  category: string
  visual: 'rag' | 'chat' | 'p2p' | 'automation' | 'site'
  tone: 'violet' | 'cyan' | 'amber'
  tagline: string
  problem: string
  built: string
  approach: string[]
  stack: string[]
  links: ProjectLink[]
  note?: string
  preview?: { wordmark: string; line: string }
}

export const featuredProject: Project = {
  id: 'rag',
  name: 'Database Question-Answering Bot',
  category: 'AI Engineering · Featured',
  visual: 'rag',
  tone: 'violet',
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
  note: 'No public demo or repository is linked for this project. The workflow diagram is an illustration of the pipeline described above, not a live connection.',
}

export const projects: Project[] = [
  {
    id: 'chatify',
    name: 'Chatify',
    category: 'Real-time application',
    visual: 'chat',
    tone: 'cyan',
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
    category: 'Peer-to-peer systems',
    visual: 'p2p',
    tone: 'violet',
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
    category: 'AI automation',
    visual: 'automation',
    tone: 'amber',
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
    note: 'Workflow sketch, built from the project outline. No public deployment is available.',
  },
  {
    id: 'jdgrandhall',
    name: 'JD Grand Hall',
    category: 'Freelance · Website',
    visual: 'site',
    tone: 'amber',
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
    preview: { wordmark: 'JD GRAND HALL', line: 'The Pinnacle of Elegance' },
  },
  {
    id: 'saraswathi',
    name: 'Sri Saraswathi Hotel',
    category: 'Freelance · Website',
    visual: 'site',
    tone: 'violet',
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
    preview: { wordmark: 'SRI SARASWATHI', line: 'Hotel · Menu' },
  },
]
