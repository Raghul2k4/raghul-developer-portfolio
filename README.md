# Rakul R — AI Developer Portfolio

**Live site:** https://raghul2k4-portfolio.netlify.app/ — portfolio of Rakul R (raghul2k4), AI developer in Nazareth, Tamil Nadu.

A from-scratch redesign (Dec 2026): deep-spruce ground, warm bone type and one
acid-lime accent (no violet, no glass). Fraunces display serif with Manrope
body and IBM Plex Mono indices. The hero carries a lightweight Three.js
"retrieval field" — the pointer acts as a query vector over an embedding
point cloud — lazy-loaded, paused off-screen, with a static-gradient fallback.
Lenis smooth scroll is synced to the GSAP ticker; the featured RAG project's
pipeline pulse is the one scroll-scrubbed moment.

**Content source of truth:** [`PORTFOLIO-CONTENT.md`](./PORTFOLIO-CONTENT.md) —
every name, link, project, skill and fact, extracted from the résumé,
`my_works.txt` and the previous site's data files. All site copy lives in the
single data file [`src/data/content.ts`](./src/data/content.ts).

## Stack

- **React 19 + Vite 8 + TypeScript**
- **Tailwind CSS v4** token system in `src/index.css`
- **Framer Motion** — hero entrance, mobile menu, project filter transitions
- **GSAP + ScrollTrigger** — RAG pipeline scroll moment
- **Lenis** — smooth scrolling, synced via `gsap.ticker`
- **Three.js** (vanilla, dynamically imported) — hero-only retrieval field
- **Lucide React** icons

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

- `#work` — featured Database Question-Answering Bot (RAG pipeline), then
  Chatify, P2P Media Platform, CRM Automation with AI, JD Grand Hall and
  Sri Saraswathi Hotel with category filters. Project visuals are live
  HTML/CSS mockups, except Sri Saraswathi Hotel, which uses a real screenshot
  of the deployed site (`public/assets/sri-saraswathi.png`).
- `#about` — story, facts strip (26 public repos · 02 internships · B.E. CSE '26 expected), working principles.
- `#capabilities` — the four skill groups from the résumé, no proficiency scores.
- `#experience` — Entrans Technologies (current) and Feathers Software &
  Technology internships, education, Python Certification (Kalvi), languages,
  and the Oct 2026 GitHub snapshot (26 repos · 1 star).
- `#contact` — email/phone/résumé plus a validated form. There is no form
  backend in this repo; a valid submit composes a real `mailto:` hand-off and
  only then shows a status line.

Existing routes are preserved: the same anchor ids (`#top`, `#work`, `#about`,
`#capabilities`, `#experience`, `#contact`) and the Netlify SPA fallback.

## Deployment (Netlify)

`netlify.toml` is configured: build `npm run build`, publish `dist`,
`/* → /index.html` (200). Deploy by connecting the repo in Netlify.

## Placeholders Rakul must supply

1. **GitHub profile URL** — none verified in the repo (`profile.github` in
   `src/data/content.ts` is `null`; hero/footer links render only when set).
2. **LinkedIn profile URL** — same, `profile.linkedin` is `null`.
3. **Production domain** — set the canonical/`og:url` in `index.html` and
   replace `https://rakulr.example` in `public/sitemap.xml`; then add the
   `Sitemap:` line to `public/robots.txt`.
4. **Résumé PDF** — `public/resume.pdf` predates the Entrans internship;
   regenerate and replace it (keep the filename).
5. **Portrait photo** — none exists in the repo; About is type-led until one
   is supplied. No stock face is used in its place.

## Project links

- JD Grand Hall — https://jdgrandhall.netlify.app/
- Sri Saraswathi Hotel — https://srisraswathihotel.netlify.app/
- Chatify — https://chatify-buy5.onrender.com (free-tier Render instance; it
  sleeps and may take a moment to wake — it timed out during the Dec 2026
  verification from the build machine, so the card uses an HTML mockup)
