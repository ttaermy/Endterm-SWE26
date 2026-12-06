# Project memory

## Product intent & audience

- Personal portfolio "TOMIRIS.EXE": immersive, artistic digital-universe experience for Tomiris, an Information Systems undergraduate at KBTU (Almaty, enrolled 2024) and aspiring Data Scientist. Built as a final TSIS submission — factual accuracy and privacy are submission requirements, not just polish.
- Must avoid looking like a generic student/CV/corporate template.
- Seven main pages with fixed navigation order: HOME, ABOUT, JOURNEY, PROJECTS, SKILLS, BEYOND, CONTACT.
- Fully static (no backend), compatible with static hosting on InfinityFree.
- Full i18n: EN / RU / KZ across all pages, including essential nav, buttons, and page content.
- Project detail pages are polished technical case studies; two featured GitHub projects: ETL Pipeline for Data Processing and Data Warehouse Design & Analysis.
- Endterm deliverables: repository docs. Completed so far: `README.md` (overview, features, verified tech stack/structure, install/dev, 5 scripts, route table, i18n explanation, InfinityFree deployment, known limitations, GitHub/LinkedIn links) and `AGENTS.md` (contributor/agent rules). TSIS report and AI evidence explicitly NOT to be created yet; do not claim deployment/public access.

## Brand personality & voice

- Futuristic, experimental, sophisticated; playful systems/terminal motifs: "TOMIRIS.EXE" logo, "SYSTEM VITALS", "send a signal", blinking cursors, status lines, monospace page labels (e.g. JOURNEY.LOG, PROJECT_001 / ETL.SYS).
- First-person, curious, data-driven tone ("Curious mind. Data-driven future.").
- Honest, conservative content standard (reinforced by TSIS pass): no fabricated stats, titles, awards, employers, duties, or exact dates — year-only where supported; aspirational entries clearly framed as forward-looking; decorative terminal labels must be non-factual (e.g. "∞ / curiosity", not fake percentages). Same no-invention rule now codified in `AGENTS.md` for future contributors.

## Visual design & UX direction

- Palette: deep forest #111B1B (base), #1C2927 (secondary dark), lime #B8E58D (accent), sage #B8C9A7, cream #F1F0E8, dusty green #D6E9E1.
- Type: Space Grotesk oversized headings, Inter body, JetBrains Mono small labels/status text.
- Signature elements: outlined (stroked) display type, rotating orbit rings with satellite dots, floating geometric shapes, crosshair marks, film-grain overlay, scrolling marquee, giant outlined section numerals, coordinate-style cards, asymmetric layered compositions.
- Case-study pattern (established by ETL page): staggered asymmetrical hero (solid + outlined title split), tech-label chips, prominent external-link CTA ("VIEW THE NOTEBOOK"), back-link; clickable/expandable stage panels as accessible `<button>`s; animated dashed data-flow connector lines with directional arrows (CSS keyframes in `index.css`); horizontal stage layout on desktop, vertical on mobile.
- Interactions: scroll-in animations (Framer Motion), hover inversion on primary CTAs, blinking cursor accents.
- Avoid: generic gradients, excessive glow, excessive rounded cards, predictable template layouts, generic dashboards.
- Minimal fixed nav bar with the seven page links, language selector, responsive mobile menu.
- Contact page: form removed entirely; direct external-channel links (safe `target="_blank"` + `rel="noopener noreferrer"`) plus a privacy-note panel. 404 page uses giant 404 typography + orbit ring + "return home / report anomaly" actions.
- Beyond page: interest cards reuse the card layout (tag, title, description, index number) with no links or dated-article framing.

## Decisions, constraints & rationale

- Stack: React + Vite + TypeScript + Tailwind + React Router + Framer Motion + lucide-react only; no extra UI/icon packages, no backend (per `.bolt/prompt` rules and user constraint). `@/` path alias used for imports.
- Supabase: `@supabase/supabase-js` is in `package.json` dependencies but has **zero imports/references in source** — unused; site is fully static. Kept in place per user instruction; documented in README + AGENTS.md.
- User explicitly forbids rebuilding the app, redesigning the homepage, or altering design/content/behavior/deps without permission; iterations are incremental. Now also encoded in `AGENTS.md`.
- Routes: `/journey` (Academic Journey, `Journey.tsx`), `/beyond` (Beyond the Screen, `Beyond.tsx`); unknown routes render dedicated 404 (`NotFound.tsx`).
- Project detail routing: `/projects/etl-pipeline` → dedicated `src/pages/EtlPipelineCase.tsx`; `/projects/data-warehouse` and unknown slugs fall through to shared `src/pages/ProjectDetail.tsx` placeholder.
- ETL case study content: JSONPlaceholder API → Pandas transform → SQLite (`posts.db`); incremental loading via MAX(id) watermark; retry (3 attempts, exponential backoff 2s base) + 5-minute scheduling; demonstrated run of 100 rows; links to real notebook at github.com/ttaermy/Data-Science/blob/main/ETL.ipynb.
- Verified content facts (use only these): school = Gymnasium No. 56 named after Kanysh Satpayev (no valedictorian/award claim); coursework: C++, Python, Algorithms & Data Structures, Databases, Statistics, Data Storage & Analysis, Power BI; tools: Python, pandas, NumPy, matplotlib, SQL, MySQL, PostgreSQL, Power BI, Git, GitHub, Microsoft Office; currently learning: Tableau, Mandarin; beginner: Korean, Spanish; fluent languages: Kazakh, Russian, English; interests: video games, Asian dramas, anime, reading, languages, cultures, travel; links: github.com/ttaermy, linkedin.com/in/ttulebayeva. Never publish age, birthday, grades/GPA, address, phone, or personal documents; no invented email.
- Journey truthful timeline: school education, KBTU Information Systems (2024–present) with actual coursework, documented volunteer participation at APhB/NChB 2024 and Almaty Tech Cup 2024 (described conservatively, no invented duties/outcomes), founding an English Language Club, aspirational closing entry.
- Removed (do not reintroduce): fabricated home stats ("12+ datasets", "4 languages", "3+ years", "DATA_SCIENCE_LOADER: 74%"), geographic coordinates, birth year, "first line of code 2022", research lab, internships, Dean's List, hackathon finalist, "cut reporting time by 60%", fake dated blog posts, Scikit-learn/D3.js/Figma/Linux/REST APIs skill claims, proficiency percentages, fake form success state.
- Build includes a `_redirects` file, but InfinityFree uses Apache — deep links like `/journey` need an `.htaccess` rewrite on the host; in-app navigation works regardless. Documented in README.
- Documentation authored only after inspecting actual repo files; no invented files, scripts, or functionality (per user instruction — treat as standing rule for all future docs).
- Client-side routing means deep links need hosting-side rewrites to `index.html`.
- Verification status (latest, after docs task): typecheck passed; lint 0 errors / 2 pre-existing react-refresh warnings in LanguageContext; production build succeeded. Visual browser testing not possible from the tool.

## Open questions & assumptions

- `/projects/data-warehouse` detail page is still a placeholder awaiting case-study treatment.
- Case-study pages currently English-only; i18n coverage for case-study content unresolved.
- Contact form removed — confirm whether a functional (demo-safe) contact mechanism is wanted later, or the links-only layout is final.
- InfinityFree hosting config: `.htaccess` for SPA deep links not yet confirmed set up on the host; build output/base path unverified against live host.
- Some removed skills (e.g. Seaborn, React, TypeScript) may warrant re-adding if the user later confirms them.
- Unused Supabase dependency: user may later want it removed or actually used; currently retained by instruction.
- TSIS report and AI evidence intentionally deferred; pending user request.