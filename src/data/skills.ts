export type SkillGroup = {
  id: string
  index: string
  title: string
  description: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    index: '01',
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
    index: '02',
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
    index: '03',
    title: 'Programming & Frontend',
    description: 'Interfaces built on top of the systems they expose.',
    skills: ['Python', 'JavaScript', 'React.js'],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Databases & Developer Tools',
    description: 'The everyday layer: storage, versioning, requests, review.',
    skills: ['MongoDB', 'Git', 'GitHub', 'VS Code', 'Postman'],
  },
]
