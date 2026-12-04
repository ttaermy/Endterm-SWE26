# Project memory

## Product intent & audience

- Personal portfolio "TOMIRIS.EXE": immersive, artistic digital-universe experience for Tomiris, an Information Systems student at KBTU and aspiring Data Scientist.
- Explicitly must avoid looking like a generic student/CV/corporate template.
- Seven main pages with fixed navigation order: HOME, ABOUT, JOURNEY, PROJECTS, SKILLS, BEYOND, CONTACT.
- Fully static (no backend), compatible with static hosting on InfinityFree.
- Full i18n: EN / RU / KZ across all pages.

## Brand personality & voice

- Futuristic, experimental, sophisticated; playful systems/terminal motifs: "TOMIRIS.EXE" logo, "SYSTEM VITALS", "send a signal", blinking cursors, status lines, monospace page labels (e.g. JOURNEY.LOG, BEYOND.TXT).
- First-person, curious, data-driven tone ("Curious mind. Data-driven future.").

## Visual design & UX direction

- Palette: deep forest #111B1B (base), #1C2927 (secondary dark), lime #B8E58D (accent), sage #B8C9A7, cream #F1F0E8, dusty green #D6E9E1.
- Type: Space Grotesk oversized headings, Inter body, JetBrains Mono small labels/status text.
- Signature elements: outlined (stroked) display type, rotating orbit rings with satellite dots, floating geometric shapes, crosshair marks, film-grain overlay, scrolling marquee, giant outlined section numerals, coordinate-style page cards.
- Interactions: scroll-in animations (Framer Motion), hover inversion on primary CTAs, blinking cursor accents.
- Avoid: generic gradients, excessive glow, excessive rounded cards, predictable template layouts.
- Asymmetrical layered compositions; consistent shared visual language across inner pages (oversized headings, monospace labels).
- Minimal fixed nav bar with the seven page links, language selector, responsive mobile menu.
- Placeholder pages still match site styling (e.g. project detail "under construction" state, 404 with giant 404 typography + orbit ring + "return home / report anomaly" actions).

## Decisions, constraints & rationale

- Stack: React + Vite + TypeScript + Tailwind + React Router + Framer Motion + lucide-react only; no extra UI/icon packages, no backend (per `.bolt/prompt` rules and user constraint).
- `@/` path alias used for module imports.
- User explicitly forbids rebuilding the app or redesigning the homepage; iterations are incremental, preserving existing styling, animations, reusable components, and homepage composition.
- Routes: `/journey` (was `/experience`, page renamed to `src/pages/Journey.tsx` — Academic Journey) and `/beyond` (was `/log`, page renamed to `Beyond.tsx` — Beyond the Screen).
- Project detail routes added: `/projects/etl-pipeline` and `/projects/data-warehouse` share `src/pages/ProjectDetail.tsx` placeholder; unknown project slug renders inline "artifact not found" state.
- Unknown routes render a dedicated 404 (`src/pages/NotFound.tsx`) instead of redirecting to Home.
- Modified files: App.tsx, Navbar.tsx, Footer.tsx, LanguageContext.tsx; created: ProjectDetail.tsx, NotFound.tsx; renamed: Journey.tsx, Beyond.tsx.
- Translations/i18n keys renamed (`journey`/`beyond`) but translated strings and personal info intentionally untouched.
- Client-side routing means deep links (e.g. `/journey`) need hosting-side rewrites to `index.html` for direct access.

## Open questions & assumptions

- Content is still placeholder/illustrative: real projects, timeline, posts, and contact details must be supplied; project detail pages are simple placeholders awaiting real content.
- Translations and personal info were not rewritten this iteration; expanded translations may need i18n mechanism review.
- InfinityFree hosting config (build output, base path, SPA rewrites for deep links) not yet addressed.
- Additional project detail routes/slugs will likely be needed as real projects are added.