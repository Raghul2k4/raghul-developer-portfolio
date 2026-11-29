# Rakul R — AI Developer Portfolio

A cinematic, dark editorial portfolio built with React, Vite, TypeScript and Framer Motion.

## Stack

- **React 19 + Vite 8 + TypeScript**
- **Framer Motion** for entrance sequences, scroll-linked transforms, layout transitions, hover states and menu animation
- **Canvas 2D** for the hero's pointer-reactive node graph (no 3D payload)
- **Lucide React** for icons
- Plain CSS with a token-based design system in `src/index.css`

Fonts are loaded from Google Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (labels).

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL. Production check:

```bash
npm run build   # typecheck + build to dist/
npm run preview # serve the production build
```

## Edit content

All copy lives in `src/data`, separate from presentation:

- `profile.ts` — name, role, contact details, availability, experience, education, certification, GitHub snapshot
- `skills.ts` — the four skill groups
- `projects.ts` — the featured case study and the project cards (problem, build, approach, stack, links, notes)

The resume at `public/resume.pdf` is the source PDF supplied with the project. Replace that file to update the download; keep the filename so existing links continue to work.

## Deployment (Netlify)

`netlify.toml` is configured already:

- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback redirect to `/index.html`

Deploy by connecting the repository in Netlify, or run:

```bash
npx netlify-cli deploy --prod --dir=dist
```

## Project links

Verified live at the time of build:

- JD Grand Hall — https://jdgrandhall.netlify.app/
- Sri Saraswathi Hotel — https://srisraswathihotel.netlify.app/
- Chatify — https://chatify-buy5.onrender.com (free-tier Render instance; it sleeps and may take a moment to wake)

The supplied Netlify dashboard URL for JD Grand Hall (`app.netlify.com/projects/jdgrandhall/`) is an admin URL, so the deployed site URL above is used instead.

## Still to add

- **Resume PDF** — `public/resume.pdf` is still the original file and does not list the current Entrans Technologies internship. Regenerate and replace it when convenient.
- **GitHub and LinkedIn URLs** are intentionally not shown because no verified profile URL was provided. Add them to `profile.ts` and link them in `src/components/Contact.tsx` / `src/components/Hero.tsx` once confirmed.
- An Open Graph social image (`og:image`) can be added to `index.html` when a 1200 × 630 asset exists.
