# Rakul R — AI Developer Portfolio

**Live site:** https://raghul2k4-portfolio.netlify.app/ · **GitHub:** [@Raghul2k4](https://github.com/Raghul2k4)

Portfolio of **Rakul R**, a freelance AI & web developer in Nazareth, Tamil Nadu — multi-agent systems, RAG, FastAPI backends, SaaS platforms, Flutter apps and business websites.

The Dec 2026 redesign is built like an award-style microsite: a counter preloader, a custom cursor, magnetic buttons, a Three.js particle "retrieval field" in the hero (the pointer acts as a query vector over an embedding constellation), an infinite marquee, giant outlined section words scrubbed by scroll, a scroll-lit featured-project pipeline, count-up stats, a scroll-filled statement, a timeline rail and a giant footer wordmark. Everything rests under `prefers-reduced-motion`, the particle field pauses off-screen, and the heavy Three.js chunk lazy-loads.

**Content source of truth:** [`src/data/content.ts`](./src/data/content.ts) — every project, skill and fact on the site lives there. Projects are curated from the 42 public repositories on GitHub: only repos with a substantive README/architecture or a live deployment are shown (tutorial clones, empty repos and private repos are excluded).

## Selected projects

| Project | What it is | Stack |
|---|---|---|
| [Multi-Agent Command Center](https://github.com/Raghul2k4/multi-agent-command-center) *(featured)* | Chief/worker agent engine — workers propose, the Chief reviews, only the commit service writes | Python, FastAPI, async agents |
| [RAG Chatbot](https://github.com/Raghul2k4/rag-chatbot) | Answers only from uploaded PDFs/text via a persisted vector store | Python, Streamlit, ChromaDB |
| [AI Customer Assist](https://github.com/Raghul2k4/ai-customer-assist) | Customer analytics, lead prioritization and an AI assistant dashboard | FastAPI, React, MongoDB |
| [Personal Agent](https://github.com/Raghul2k4/personal-agent) | Windows-first desktop AI companion with permission-controlled tools | LangGraph, Tauri, Flutter, MCP |
| [GymFlow SaaS](https://github.com/Raghul2k4/gymflow-saas) | Multi-tenant gym platform — one backend, five apps, per-gym isolation | Node/Express, MongoDB, React, React Native |
| [Chatify](https://github.com/Raghul2k4/chatify) | Real-time messaging with JWT auth and presence ([live demo](https://chatify-buy5.onrender.com)) | JavaScript, Socket.IO, JWT |
| [Attendly](https://github.com/Raghul2k4/attendly) | Attendance tracking with geofence/QR punch validated server-side | Flutter, Supabase, PostgreSQL |
| [NEEDS](https://github.com/Raghul2k4/needs) | Community mutual-aid platform — ask, discover, offer, connect, complete | Flutter, Firebase |
| [JD Grand Hall](https://jdgrandhall.netlify.app/) | Freelance venue website for a marriage hall in Nazareth | Website build, Netlify |
| [Sri Saraswathi Hotel](https://srisraswathihotel.netlify.app/) | Menu-first restaurant website | Website build, Netlify |

## Stack

- **React 19 + Vite 8 + TypeScript**
- **Tailwind CSS v4** token system in `src/index.css` (Spruce / Bone / acid-lime, Fraunces + Manrope + IBM Plex Mono)
- **Framer Motion** — hero entrance, reveals, layout-animated project filters, accordion, cursor-follow assists
- **GSAP + ScrollTrigger** — featured pipeline pulse, synced to the scroll ticker
- **Lenis** — smooth scrolling
- **Three.js** (vanilla, dynamically imported) — hero-only particle retrieval field with constellation mesh
- **Lucide React** icons (plus a local GitHub brand icon in `src/components/icons.tsx`)

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build    # typecheck + production build to dist/
npm run preview  # serve the production build
```

## Structure

- `#top` — hero with the particle retrieval field, rotating "currently building" line, magnetic CTAs
- `#work` — featured Multi-Agent Command Center (scroll-scrubbed pipeline), then filterable projects with live HTML/CSS product mockups and GitHub/live links
- `#about` — scroll-filled statement, count-up facts (42 public repos · 10 selected builds · 2 internships), working principles, freelance services
- `#capabilities` — interactive accordion of the five skill groups the projects actually use
- `#experience` — Entrans Technologies (current) and Feathers Software & Technology internships with a scroll progress rail, education, certification, languages
- `#contact` — email/phone/GitHub plus a validated form that composes a real `mailto:` hand-off (no form backend in this repo)

## Deployment (Netlify)

`netlify.toml` is configured: build `npm run build`, publish `dist`, SPA fallback to `index.html`. Deploy by connecting the repo in Netlify.

## Placeholders Rakul must supply

1. **LinkedIn profile URL** — `profile.linkedin` in `src/data/content.ts` is `null`; the link renders only when set. (GitHub is set: `https://github.com/Raghul2k4`.)
2. **Updated résumé PDF** — `public/resume.pdf` predates the current role and projects; regenerate and replace it (keep the filename).
3. **Portrait photo** — none exists in the repo; About is type-led until one is supplied.
