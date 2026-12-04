# Project memory

## Product intent & audience

- Personal portfolio "TOMIRIS.EXE": immersive, artistic digital-universe experience for Tomiris, an Information Systems student at KBTU and aspiring Data Scientist.
- Must avoid looking like a generic student/CV/corporate template.
- Seven main pages with fixed navigation order: HOME, ABOUT, JOURNEY, PROJECTS, SKILLS, BEYOND, CONTACT.
- Fully static (no backend), compatible with static hosting on InfinityFree.
- Full i18n: EN / RU / KZ across all pages.
- Project detail pages are evolving from placeholders into polished, interactive technical case studies with real project content.

## Brand personality & voice

- Futuristic, experimental, sophisticated; playful systems/terminal motifs: "TOMIRIS.EXE" logo, "SYSTEM VITALS", "send a signal", blinking cursors, status lines, monospace page labels (e.g. JOURNEY.LOG, PROJECT_001 / ETL.SYS).
- First-person, curious, data-driven tone ("Curious mind. Data-driven future.").
- Case-study content is honest and technical: no invented business clients, production deployments, or business impact — only what the notebook actually demonstrates.

## Visual design & UX direction

- Palette: deep forest #111B1B (base), #1C2927 (secondary dark), lime #B8E58D (accent), sage #B8C9A7, cream #F1F0E8, dusty green #D6E9E1.
- Type: Space Grotesk oversized headings, Inter body, JetBrains Mono small labels/status text.
- Signature elements: outlined (stroked) display type, rotating orbit rings with satellite dots, floating geometric shapes, crosshair marks, film-grain overlay, scrolling marquee, giant outlined section numerals, coordinate-style cards, asymmetric layered compositions.
- Case-study pattern (established by ETL page): staggered asymmetrical hero (solid + outlined title split), tech-label chips, prominent external-link CTA ("VIEW THE NOTEBOOK"), back-link; clickable/expandable stage panels as accessible `<button>`s; animated dashed data-flow connector lines with directional arrows (CSS keyframes in `index.css`); horizontal stage layout on desktop, vertical on mobile.
- Interactions: scroll-in animations (Framer Motion), hover inversion on primary CTAs, blinking cursor accents.
- Avoid: generic gradients, excessive glow, excessive rounded cards, predictable template layouts, generic dashboards.
- Minimal fixed nav bar with the seven page links, language selector, responsive mobile menu.
- Placeholder pages still match site styling (project detail "under construction" state, 404 with giant 404 typography + orbit ring + "return home / report anomaly" actions).

## Decisions, constraints & rationale

- Stack: React + Vite + TypeScript + Tailwind + React Router + Framer Motion + lucide-react only; no extra UI/icon packages, no backend (per `.bolt/prompt` rules and user constraint).
- `@/` path alias used for module imports.
- User explicitly forbids rebuilding the app or redesigning the homepage; iterations are incremental, preserving existing styling, animations, reusable components, and homepage composition.
- Routes: `/journey` (Academic Journey, `Journey.tsx`) and `/beyond` (Beyond the Screen, `Beyond.tsx`).
- Project detail routing: `/projects/etl-pipeline` renders dedicated `src/pages/EtlPipelineCase.tsx` (full case study); `/projects/data-warehouse` and unknown slugs fall through to shared `src/pages/ProjectDetail.tsx` placeholder (old ETL stub removed; unknown slug renders inline "artifact not found" state).
- ETL case study content: JSONPlaceholder API → Pandas transform → SQLite (`posts.db`, `posts` table); incremental loading via MAX(id) watermark; retry (3 attempts) + exponential backoff (2s base) + 5-minute scheduling; demonstrated run of 100 rows; links to real notebook at github.com/ttaermy/Data-Science/blob/main/ETL.ipynb.
- Unknown routes render a dedicated 404 (`src/pages/NotFound.tsx`) instead of redirecting to Home.
- Files created so far: `Journey.tsx`, `Beyond.tsx`, `ProjectDetail.tsx`, `NotFound.tsx`, `EtlPipelineCase.tsx`; modified: `App.tsx`, `Navbar.tsx`, `Footer.tsx`, `LanguageContext.tsx`, `index.css`.
- Translations/i18n keys renamed (`journey`/`beyond`) but translated strings and personal info intentionally untouched.
- Client-side routing means deep links (e.g. `/journey`) need hosting-side rewrites to `index.html` for direct access.
- Typecheck and production build verified passing after ETL case study work.

## Open questions & assumptions

- Remaining project detail pages (e.g. data-warehouse) are still placeholders awaiting case-study treatment; likely more slugs/routes as real projects are added.
- Case-study pages currently English-only; i18n coverage for new case-study content unresolved.
- Other content (timeline, posts, contact details) still placeholder/illustrative.
- Expanded translations may need i18n mechanism review.
- InfinityFree hosting config (build output, base path, SPA rewrites for deep links) not yet addressed.