# PORTFOLIO CONTENT INVENTORY — Rakul R (single source of truth)

Extracted 2026-12-10 from the repo as found: `Rakul_R_resume.txt`,
`Rakul_R_resume.pdf` = `public/resume.pdf` (identical bytes, SHA-256
9D46586B…CD1), `my_works.txt`, `src/data/profile.ts`, `src/data/projects.ts`,
`src/data/skills.ts`, all components, `index.html`, `package.json`,
`netlify.toml`, `README.md`, `agent.md`, `refrence_design.webp`.
Nothing below was invented. Items marked PLACEHOLDER / MISSING must be
supplied by Rakul — they must never be presented as verified facts.

## Identity

- Name: **Rakul R** (wordmark shown as "Rakul R®" / "RAKUL R" in the old site)
- Role: **AI Developer**
- Location: **Nazareth, Tamil Nadu, India** (short: "Nazareth, IN"; UTC+5:30 IST)
- Email: **rameshraghul75@gmail.com** (`mailto:rameshraghul75@gmail.com`)
- Phone: **+91 9514431620** (`tel:+919514431620`)
- Resume text (verbatim, `Rakul_R_resume.txt:1-4`):
  `RAKUL R / AI DEVELOPER / Nazareth, Tamil Nadu | +91 9514431620 | rameshraghul75@gmail.com / LinkedIn | GitHub | Portfolio`
- Summary (verbatim, resume): "Aspiring AI Developer with project experience in
  Python-based backend development, large language model (LLM) integration, and
  retrieval-augmented generation (RAG) concepts. Familiar with FastAPI,
  database-connected AI workflows, and evaluating LLMs for question-answering
  tasks. Interested in practical AI applications for information retrieval and
  automation."
- Hero summary (old site, `profile.ts:12-13`): "I'm Rakul R, an AI Developer
  building applications with LLMs, retrieval systems, backend engineering, and
  intelligent automation."
- Status (old site): "AI Developer Intern @ Entrans" / "Open to opportunities — 2026"

## Social links — MISSING (do not invent)

- GitHub URL: **null in `profile.ts` — no verified profile URL anywhere in the repo.**
  PLACEHOLDER: Rakul must supply the GitHub profile URL.
- LinkedIn URL: **null in `profile.ts` — the resume says "LinkedIn" with no URL.**
  PLACEHOLDER: Rakul must supply the LinkedIn profile URL.
- Therefore the new site links only verified contacts: email, phone, résumé PDF.
  No GitHub/LinkedIn buttons are rendered until URLs are supplied.

## Photo — MISSING

- There is **no photograph of Rakul** anywhere in the repo (checked `public/`,
  `src/`, root). No stock face may be presented as him.
  PLACEHOLDER: supply a real portrait for the About section.

## Experience (verbatim substance)

1. **AI Developer Intern — Entrans Technologies** (current, "5 months" per old
   site data; no duties listed there). Summary in old site: "Currently working
   as an AI Developer Intern, five months in." Badge: Current.
   NOTE: the résumé PDF does not list this role yet (old README flags this).
   PLACEHOLDER: regenerate résumé PDF to include Entrans.
2. **Software Development Intern — Feathers Software & Technology, Nagercoil**
   - "Developed web application features, integrated frontend and backend
     services, implemented REST APIs, and collaborated on performance and
     usability improvements."
   - "Participated in code reviews and applied practices for clean,
     maintainable code."
   Old site phrasing of the same points is in `profile.ts:62-69`. No dates given — none invented.

## Education

- B.E. Computer Science and Engineering, **2022–2026 (Expected)**
- Satyam College of Engineering and Technology, Anna University — Nagercoil, Tamil Nadu
- Old site status line: "Expected 2026". (Not claimed as completed.)

## Certification & languages

- Python Certification — Kalvi Institution
- Tamil (Native), English (Fluent)

## Skills (verbatim groups from `skills.ts` + resume)

1. AI & LLM Engineering — "Getting a model to answer from evidence instead of
   memory.": Generative AI fundamentals, LLM integration, RAG concepts,
   Prompt design, LLM question answering, AI workflow automation
2. Backend & APIs — "Services that are predictable to call and easy to debug.":
   FastAPI, REST API development, Database integration, JWT authentication,
   Real-time communication, Frontend / backend integration
3. Programming & Frontend — "Interfaces built on top of the systems they expose.":
   Python, JavaScript, React.js
4. Databases & Developer Tools — "The everyday layer: storage, versioning,
   requests, review.": MongoDB, Git, GitHub, VS Code, Postman

## Projects (6, verbatim substance from `projects.ts` + resume + `my_works.txt`)

### 1. Database Question-Answering Bot (featured) — id `rag`
- Category: AI Engineering. Tagline: "Retrieval-augmented answers over stored records"
- Problem: questions about stored data answered from model memory, not records.
- Built: retrieves relevant records from a database, passes them to an LLM as
  context, returns an answer from that evidence — via FastAPI.
- Approach: question → FastAPI endpoint cleanup → database retrieval → context
  block → LLM with context → answer. Llama 3.1 8B compared with other models on
  answer quality and speed.
- Stack: Python, FastAPI, Database retrieval, Llama 3.1 8B, Prompt design
- Links: none. Note: "No public demo or repository is linked for this project."

### 2. Chatify — id `chatify`
- Category: Real-time application. Tagline: "Live messaging with authenticated identities"
- Built: real-time messaging with JWT authentication, live updates,
  user-presence indicators, Socket.IO (pushed, not polled).
- Stack: JavaScript, Socket.IO, JWT authentication, Real-time messaging
- Live demo: https://chatify-buy5.onrender.com — note: "Hosted on a free tier —
  the instance sleeps and can take a moment to wake." (Verified 2026-12-10:
  request timed out from this machine; likely asleep on free tier.)
- Repo `chatify` exists in GitHub list (Jul 25, 2025) but no verified repo URL.

### 3. P2P Media Platform — id `p2p`
- Category: Peer-to-peer systems. Tagline: "Direct media transfer with blockchain-based identity"
- Built: peer-to-peer media-sharing with blockchain-based user authentication
  and frontend upload/download workflows.
- Stack: JavaScript, Peer-to-peer transfer, Blockchain-based auth, Upload/download flows
- Links: none. Note: exploration — "not presented as a fully decentralised,
  encrypted, or trustless system."

### 4. CRM Automation with AI — id `crm`
- Category: AI automation. Tagline: "A model step inside a repetitive workflow"
- Built: trigger → data processing → AI (LLM) step → action.
- Stack: Python, LLM integration, Workflow automation, API integration
- Links: none. Note: "No public deployment is available."

### 5. JD Grand Hall — id `jdgrandhall`
- Category: Freelance · Website. Tagline: "A luxury venue site for a marriage hall in Nazareth"
- Built: single-page marketing site — amenities, gallery, testimonials,
  capacity details, prominent call flow. Wordmark preview: "JD GRAND HALL /
  The Pinnacle of Elegance".
- Stack: Website build, Responsive layout, Image gallery, Netlify deployment
- Live: https://jdgrandhall.netlify.app/ (the `app.netlify.com/projects/...`
  URL in `my_works.txt` is an admin URL, not public — old README documents this)
- Verified 2026-12-10: HTTP 200 via curl; headless-Chrome screenshot rendered
  blank (page appears animation/JS-gated), so the card uses an HTML mockup.

### 6. Sri Saraswathi Hotel — id `saraswathi`
- Category: Freelance · Website. Tagline: "A menu-first site for a local restaurant"
- Built: menu-focused website, light visual treatment for quick phone reading.
  Wordmark preview: "SRI SARASWATHI / Hotel · Menu". Live-site splash reads
  "Welcome to Sri Saraswathi Hotel — AUTHENTIC SOUTH INDIAN SPECIALS".
- Stack: Responsive layout, Menu presentation, Netlify deployment
- Live: https://srisraswathihotel.netlify.app/ (HTTP 200 verified; a real
  screenshot was captured 2026-12-10 → `public/assets/sri-saraswathi.png`)

### GitHub snapshot (`my_works.txt`, Oct 2026 — supplied figures, unverified live)
- 26 public repositories, 1 star, 0 packages. Languages: Dart, JavaScript, Python, HTML.
- Repo list (name — language — last updated): attendly(Dart, Oct 28 2026),
  agent-ops(Python, Oct 21 2026), due_reminder(Dart, Oct 13 2026),
  local_talk(Dart, Oct 8 2026), ml-service-(JavaScript, Sep 29 2026),
  sync_mov_be(JavaScript, Sep 25 2026), sync_mov_fe(JavaScript, Sep 25 2026),
  Database_retreival_bot(Python, Sep 17 2026), fastApi_Todo(Python, Sep 10 2026),
  QuickAt(JavaScript, Jul 30 2026), nellai_taxi(Dart, Jul 12 2026),
  Gym-SaaS(JavaScript, Apr 18 2026), ARM24(JavaScript, Mar 11 2026),
  mars-landing-site(JavaScript, Mar 9 2026), chatify(JavaScript, Jul 25 2025),
  chat-app-FE(JavaScript, Apr 5 2025), chat-app-BE(JavaScript, Apr 3 2025),
  Ghost(JavaScript, Feb 28 2025), FlipDrop(JavaScript, Oct 18 2024),
  Random_joke_api(JavaScript, Aug 14 2024), Formik_input_Validation(JavaScript,
  Aug 14 2024), ReactProjct(JavaScript, Apr 18 2024), array_methods(HTML,
  Mar 11 2024), api_practice(JavaScript, Mar 8 2024), CalcAndBmiCalc(JavaScript,
  Mar 7 2024), To-Do-project(JavaScript, Mar 7 2024).
- `my_works.txt` note: "these are my non hosted projects while learning".
  These learning repos are inventoried here but are not portfolio projects
  (no descriptions/links verified); the snapshot counts (26 repos) are shown.

## About copy (old site — authored copy, keep substance)

- Bottom line: "I build AI products where the model is one part — the
  retrieval, the backend and the interface decide whether answers are
  actually good."
- "I'm Rakul — an AI developer from Nazareth, Tamil Nadu. My work sits where
  large language models meet real systems: database-connected retrieval
  workflows, FastAPI services, prompt design and LLM evaluation."
- "Currently an AI Developer Intern at Entrans Technologies. Previously built
  REST integrations and web features at Feathers Software & Technology, and
  shipped freelance sites for local businesses along the way."
- Facts strip: 26 public repositories · 02 software internships · '26 B.E. CSE
- How I work: 1) Evidence over vibes — retrieval first, generation second.
  2) Ship the boring parts well — auth, APIs, schemas, deploys.
  3) Learn in public — twenty-six public repositories.

## Contact mechanism (existing, must not break)

- There is **no form endpoint, no backend, no analytics ID, no env config**
  anywhere in the repo. The old site's contact = `mailto:` link + copy-email
  button + résumé download. The new form therefore composes a `mailto:` with
  subject/body (the only real "send" available) and never claims success
  unless the mail client was actually invoked.
- Résumé file: `public/resume.pdf` (download name "Rakul-R-Resume.pdf").
  PLACEHOLDER: regenerate it to include the Entrans internship.

## Routes / slugs (existing — preserve exactly)

Single-page app, Netlify SPA fallback (`/* → /index.html`, 200, `netlify.toml`).
Anchor sections: `#top` (hero), `#about`, `#capabilities`, `#work`,
`#experience`, `#contact`, `#footer`. No per-project routes exist; project
ids (`rag`, `chatify`, `p2p`, `crm`, `jdgrandhall`, `saraswathi`) are kept as
the card keys. Nav labels: About, Capabilities, Work, Experience, Contact.

## Stack (from package.json — keep)

React 19.3.1, Vite 8, TypeScript 7, Tailwind CSS v4 (`@tailwindcss/vite`),
Framer Motion 14.7.1, lucide-react 1.63.0. Build: `tsc --noEmit && vite build`
→ `dist/`. Deploy: Netlify (`npm run build`, publish `dist`, NODE_VERSION 22).
Added by this redesign: `lenis`, `gsap`, `three` (lazy-loaded, hero only).
No React Three Fiber was present, so vanilla Three.js is used.

## SEO as found

- Title: "Rakul R® — AI Developer"; meta description present; theme-color
  #0a0a0b; OG/Twitter title+description present; **no og:image, no canonical,
  no JSON-LD, no sitemap.xml, no robots.txt, no custom domain found.**
  PLACEHOLDER: canonical domain must be supplied by Rakul before launch
  (og:image ships as a root-relative path until then).
- Favicon: `public/favicon.svg` (orange asterisk on dark) — replaced with the
  new mark; filename kept.

## Assets as found

- Reused: `public/resume.pdf`; live-site screenshot of Sri Saraswathi Hotel
  captured during research → `public/assets/sri-saraswathi.png`.
- HTML/CSS mockups (no invented product shots): RAG pipeline diagram, Chatify
  chat UI, P2P node diagram, CRM flow, JD Grand Hall venue mock.
- `refrence_design.webp` is a third-party template screenshot (Codespot) —
  reference only, never used as site imagery.
- No Unsplash/Pexels photo was needed: no section required a photograph, and
  no stock face may stand in for Rakul. PLACEHOLDER above covers the portrait.
