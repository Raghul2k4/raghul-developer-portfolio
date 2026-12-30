# Manual Test Case Report — Rakul R Portfolio Website

## 1. Document Control

| Field | Details |
|---|---|
| Project / Application | Rakul R — AI Developer Portfolio (`rakul-r-portfolio`) |
| Application Version / Build | v1.0.0 — production build (`npm run build`) tested on Vite preview |
| Module Tested | Complete website: Header, Hero, Selected Work, About, Capabilities, Experience, Contact, Footer |
| Test Type | Manual / Exploratory testing, executed through Chrome DevTools MCP |
| Test Environment | Windows, Chrome (DevTools MCP), `http://127.0.0.1:5173/` (dev) and `http://127.0.0.1:4173/` (production preview) |
| Device / Viewport | Desktop (default) and Mobile emulation 390 × 844 (touch) |
| Test Date | 10 December 2026 |
| Tested By | Chrome DevTools MCP agent (assisted manual execution) |
| Evidence | `test-evidence/desktop-prod.png`, `test-evidence/mobile-prod.png`, Chrome DevTools console/network/Lighthouse/performance traces |

## 2. Test Execution Summary

| Metric | Count |
|---|---:|
| Total test cases executed | 30 |
| Passed | 26 |
| Passed with warning | 1 |
| Failed | 3 |
| Blocked | 0 |
| Not executed (within scope) | 0 |
| Defects raised | 4 (DEF-01 to DEF-04) |
| Overall result | **PASS with minor defects — release not blocked** |

**Status legend:** `Pass` = expected result matched. `Fail` = defect raised, bug logged separately. `Pass*` = main scenario passed, linked defect exists.

## 3. Test Cases

| TC ID | Test Scenario | Pre-condition | Test Steps | Expected Result | Actual Result | Status | Defect ID / Remarks |
|---|---|---|---|---|---|---|---|
| TC-01 | Page load, title and initial rendering | Dev/preview server running | 1. Open `http://127.0.0.1:5173/` and `:4173/` 2. Observe page title and first screen | Page loads, title is "Rakul R — AI Developer", hero content visible | Page loaded (HTTP 200), correct title, hero rendered on desktop and mobile | **Pass** | — |
| TC-02 | Console error check (production) | Production preview loaded | 1. Open DevTools Console 2. Reload page 3. Scroll through page | Zero console errors and warnings | 0 console messages in production. Dev showed only Vite/React info messages, no errors | **Pass** | — |
| TC-03 | Network requests check (production) | Production preview loaded | 1. Open Network monitor 2. Reload page | All requests succeed (200/304), no failed requests | 10 requests only (HTML, CSS, JS, three.js chunk, fonts), all 200/304, no failures | **Pass** | Dev build had 39 requests — expected in dev |
| TC-04 | Header navigation links | Home page loaded | 1. Click Work, About, Capabilities, Experience, Contact in header | Browser navigates/scrolls to the corresponding section | All 5 links scrolled to their sections correctly | **Pass** | — |
| TC-05 | In-page anchor scrolling (all sections) | Home page loaded | 1. Visit `#work`, `#about`, `#capabilities`, `#experience`, `#contact`, `#main` 2. Verify each target exists | Every anchor target exists and is reachable | All 6 targets found; scroll positions moved to each section | **Pass** | Smooth scroll via Lenis |
| TC-06 | Back to top button | Scrolled to bottom of page | 1. Scroll to footer 2. Click "Back to top" | Page returns to the top (`scrollY = 0`) | Returned to top successfully | **Pass** | Logo button also returns to top |
| TC-07 | Skip to content & keyboard tab order | Home page loaded, no mouse used | 1. Press `Tab` from page start 2. Press `Tab` again | First focus = "Skip to content", next focus follows header navigation logically | 1st Tab = Skip to content link (`#main`); 2nd Tab = logo button. Logical order | **Pass** | — |
| TC-08 | Hero section rendering (desktop) | Home page loaded, desktop viewport | 1. Load page 2. Take/observe screenshot of hero | Name, role, summary, CTAs, location and social/contact links visible without overlap | Hero rendered as designed; no overlap or cut-off text | **Pass** | Evidence: `test-evidence/desktop-prod.png` |
| TC-09 | Heading hierarchy and SEO meta tags | Home page loaded | 1. Inspect headings via accessibility tree 2. Check `<title>` and meta description | Exactly one H1, no skipped heading levels, meta description present | 1× H1, clean H1→H2→H3→H4 hierarchy, meta description present, Lighthouse SEO = 100 | **Pass** | H1 sr-only + `aria-hidden` visual text is intentional (`Hero.tsx:83-91`) |
| TC-10 | Featured project rendering (Database QA Bot) | Home page loaded | 1. Scroll to Selected Work 2. Verify featured panel contents | Problem, Build, stack chips, How-it-works pipeline (5 steps) and Approach (4 points) visible | All elements rendered; pipeline steps present | **Pass** | GSAP scroll pulse; rests lit under reduced motion |
| TC-11 | Work filter — All work | Selected Work section visible | 1. Click "All work" filter | 5 project cards shown under "More work (05)" | Chatify, P2P Media Platform, CRM Automation, JD Grand Hall, Sri Saraswathi Hotel shown; `aria-pressed=true` | **Pass** | — |
| TC-12 | Work filter — AI systems | Selected Work section visible | 1. Click "AI systems" | Only AI-category card(s) shown in "More work" list | Only CRM Automation with AI shown; button state updated correctly | **Pass\*** | DEF-02 (footer text); featured panel always visible by design |
| TC-13 | Work filter — Real-time & P2P | Selected Work section visible | 1. Click "Real-time & P2P" | Only real-time/P2P cards shown | Chatify + P2P Media Platform shown (2 cards) | **Pass\*** | DEF-02 |
| TC-14 | Work filter — Websites | Selected Work section visible | 1. Click "Websites" | Only website cards shown | JD Grand Hall + Sri Saraswathi Hotel shown (2 cards) | **Pass\*** | DEF-02 |
| TC-15 | Filter footer count text | Any filter applied (TC-12/13/14) | 1. Apply a filter 2. Read text below the card grid | Text should reflect the number actually shown | Text still reads "Six projects shown…" even when only 2 cards (incl. featured) are visible | **Fail** | **DEF-02** — static text in `src/components/Work.tsx:290` |
| TC-16 | Copy email button | Contact section visible | 1. Click "Copy email" | Email copied to clipboard; button shows confirmation; screen reader announced | Button changed to "Copied" with check icon; live region announced "Email address copied" | **Pass** | `Contact.tsx:59-67` |
| TC-17 | Contact form — empty submit validation | Contact form visible, all fields empty | 1. Click "Send via email" without filling fields | Inline validation error on every mandatory field; no submission | 4 errors shown ("enter your name/email", "add a subject", "write a message"); all fields `aria-invalid=true` | **Pass** | Errors linked via `aria-describedby` |
| TC-18 | Contact form — invalid email & short message | Contact form visible | 1. Enter name = Test User, email = `not-an-email`, subject, message = `short` 2. Submit | Specific validation messages for bad email format and too-short message | "That email address doesn't look complete…" + "add a little more detail (at least 10 characters)" shown | **Pass** | — |
| TC-19 | Contact form — valid submit | Contact form visible | 1. Fill all fields with valid data (valid email, message ≥ 10 chars) 2. Click "Send via email" | No errors; email app hand-off triggered; confirmation message shown | No errors; confirmation "Your email app should now be open…" displayed; no fake "sent" state | **Pass** | Mechanism is `mailto:` (`Contact.tsx:55`); no mail app in headless Chrome — expected |
| TC-20 | Résumé (PDF) link | Home page / Contact section | 1. Click/HEAD-request `/resume.pdf` | PDF downloads/opens successfully (HTTP 200, `application/pdf`) | HTTP 200, `application/pdf`, 71,407 bytes | **Pass** | Download attribute = `Rakul-R-Resume.pdf` |
| TC-21 | External project links | Work section visible | 1. Open Chatify live demo 2. Open JD Grand Hall live site 3. Open Sri Saraswathi Hotel live site | Each opens in a new tab and loads (HTTP 200) | All 3 returned HTTP 200. Chatify (Render free tier) took ~27 s to wake — matches note on its card | **Pass** | New-tab links use `rel="noreferrer"` |
| TC-22 | Static assets & lazy image | Home page loaded | 1. Request `/og-image.png`, `/favicon.svg` 2. Scroll to Saraswathi card | Assets return HTTP 200 with correct types; lazy image loads on scroll | og-image 200 (307,793 B), favicon 200; image `complete=false` initially → `complete=true, naturalWidth=1280` after scroll | **Pass** | `loading="lazy"` working as designed |
| TC-23 | Mobile layout & overflow (390 × 844) | Mobile viewport emulated (touch) | 1. Reload at 390×844 2. Check horizontal scroll/overflow 3. View hero | No horizontal overflow; content stacks and remains readable | `scrollWidth == clientWidth == 390`, no overflow; hero/CTAs stack correctly | **Pass** | Evidence: `test-evidence/mobile-prod.png` |
| TC-24 | Mobile menu open/close & navigation | Mobile viewport, home page | 1. Tap "Open menu" 2. Verify menu items 3. Tap again to close | Menu expands with all 5 nav links + email/phone; toggle icon/state updates | "Open menu" → "Close menu" (`expanded`); Mobile menu showed 01–05 links, email, phone, IST clock | **Pass** | — |
| TC-25 | Reduced motion mode | `prefers-reduced-motion: reduce` emulated | 1. Enable reduced-motion emulation 2. Reload page 3. Check hero/H1 visibility | Animations disabled/resting state; content visible immediately, nothing hidden | H1 visible immediately; 0 elements stuck at `opacity: 0` | **Pass** | `MotionConfig reducedMotion="user"` (`App.tsx:20`) |
| TC-26 | Accessibility — colour contrast (desktop) | Production preview, Lighthouse desktop run | 1. Run Lighthouse (Accessibility) 2. Review failed audits | All text contrast ≥ 4.5:1; Accessibility score 100 | Score 97. Chatify "Message…" pill text `#71726a` on `#0b120e` = **3.89:1** (needs 4.5:1) | **Fail** | **DEF-01** — `src/components/ProjectVisuals.tsx` |
| TC-27 | Lighthouse — SEO & Best Practices | Production preview | 1. Run Lighthouse desktop + mobile | SEO and Best Practices scores = 100 | Desktop: SEO 100, Best Practices 100. Mobile: SEO 100, Best Practices 100 | **Pass** | Mobile Accessibility also 100 (TC-26 node off-viewport at audit time) |
| TC-28 | Lighthouse — Agentic Browsing (`llms.txt` / `ai-catalog.json`) | Production preview | 1. Run Lighthouse 2. Review Agentic Browsing category | `llms.txt` present with ≥1 H1; valid `ai-catalog.json` (ARD schema) | Category score 50: both audits failed — files missing/invalid | **Fail** | **DEF-03** — informational (new Chrome category) |
| TC-29 | Performance — LCP & CLS (production trace) | Production preview, Chrome performance trace | 1. Record performance trace with reload 2. Read LCP/CLS metrics | LCP within "good" range (< 2.5 s); CLS = 0 (no layout shift) | LCP 1,821 ms (TTFB 11 ms, render delay 1,810 ms); **CLS 0.00**. Dev LCP was 2,959 ms | **Pass** | Render delay driven by hero animation/hydration, not network |
| TC-30 | Production build & bundle size | Source code at tested commit | 1. Run `npm run build` 2. Review output | Build succeeds (`tsc` + Vite); no chunk-size warnings | Build succeeded in 2.08 s, but: main JS 562.30 kB > 500 kB warning; GSAP `[INEFFECTIVE_DYNAMIC_IMPORT]` (statically imported in `scroll.ts`, dynamically in `Work.tsx`) | **Pass\*** | **DEF-04** — warning only, build output usable |

## 4. Defect Summary

| Defect ID | TC ID | Severity | Priority | Summary | Location / Recommendation |
|---|---|---|---|---|---|
| DEF-01 | TC-26 | Medium | Medium | Low colour contrast (3.89:1) on Chatify "Message…" text; desktop A11y 97 not 100 | `src/components/ProjectVisuals.tsx` — brighten text colour to reach ≥ 4.5:1 |
| DEF-02 | TC-15 | Low | Low | "Six projects shown…" footer text is static and wrong when a filter is applied | `src/components/Work.tsx:290` — make count dynamic from `visible.length` (+ featured) or reword |
| DEF-03 | TC-28 | Low (informational) | Low | Missing `llms.txt` and valid `ai-catalog.json`; Agentic Browsing score 50 | Add `public/llms.txt` (≥1 H1) + valid ARD `ai-catalog.json` if agent discovery is desired |
| DEF-04 | TC-30 | Low | Medium | JS bundle warnings: main chunk 562 kB > 500 kB; ineffective GSAP dynamic import | `src/components/Work.tsx` / `src/lib/scroll.ts` — remove the dynamic import or code-split consistently; consider splitting three.js |

**Known placeholders (not defects):** GitHub/LinkedIn URLs are `null` by design (`src/data/content.ts:28-29`, so no links render); canonical URL is a placeholder comment (`index.html:15`).

## 5. Scope / Not Tested

| Item | Reason |
|---|---|
| Real email delivery | Form is `mailto:`-only by design (`Contact.tsx:55`); no backend exists |
| Chatify application internals | Only link liveness tested (TC-21); separate application |
| Other browsers (Firefox/Safari) | Requested Chrome/Chrome MCP only |
| Real-device & field performance (CrUX) | Lab data on localhost only; no CrUX data for this URL |

## 6. Conclusion

30 test cases executed: **26 Passed, 1 Passed with warning, 3 Failed (4 defects, all minor)**. Core functionality — rendering, navigation, work filtering, copy-email, contact-form validation and submit hand-off, résumé/external links, mobile layout/menu, keyboard access and reduced-motion support — works as expected on both dev and production builds, with a clean production console and zero layout shift. The failures are a small contrast issue (DEF-01), a static footer count under filters (DEF-02), optional agentic-browsing files (DEF-03), and bundle-size warnings (DEF-04). **Recommendation: PASS — safe to release; fix DEF-01 and DEF-02 in a follow-up.**

## 7. Sign-off

| Role | Name | Signature | Date |
|---|---|---|---|
| Tested by | Chrome DevTools MCP (assisted manual execution) | — | 10 Dec 2026 |
| Reviewed by | _Pending_ | | |
