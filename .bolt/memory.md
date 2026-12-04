# Project memory

## Product intent & audience

- Personal portfolio "TOMIRIS.EXE": immersive, artistic digital-universe experience for Tomiris, an Information Systems student at KBTU and aspiring Data Scientist.
- Explicitly must avoid looking like a generic student/CV/corporate template.
- Seven main pages: Home, About, Projects, Skills, Path, Log (blog), Contact.
- Fully static (no backend/database), must be compatible with static hosting on InfinityFree.
- Full i18n: EN / RU / KZ — all pages translated in all three languages.

## Brand personality & voice

- Futuristic, experimental, sophisticated; playful systems/terminal motifs: "TOMIRIS.EXE" logo, "SYSTEM VITALS", "send a signal", "transmission" blog cards, blinking cursors, status lines.
- First-person, curious, data-driven tone ("Curious mind. Data-driven future.").

## Visual design & UX direction

- Palette: deep forest #111B1B (base), #1C2927 (secondary dark), lime #B8E58D (accent), sage #B8C9A7, cream #F1F0E8, dusty green #D6E9E1.
- Type: Space Grotesk for oversized headings, Inter body, JetBrains Mono for small labels/status text.
- Signature elements: outlined (stroked) display type, rotating orbit rings with satellite dots, floating geometric shapes, crosshair marks, film-grain overlay, scrolling text marquee, giant outlined section numerals ("01"), coordinate-style page cards.
- Interactions: scroll-in animations (Framer Motion), hover inversion on primary CTAs, blinking cursor accents.
- Avoid: generic gradients, excessive glow, excessive rounded cards, predictable template layouts.
- Asymmetrical compositions, layered visuals; consistent shared visual language across all inner pages (oversized headings, monospace labels).
- Minimal fixed nav bar with all seven page links, language selector, responsive mobile menu.

## Decisions, constraints & rationale

- Stack: React + Vite + TypeScript + Tailwind + React Router + Framer Motion + lucide-react only; no extra UI/icon packages (per `.bolt/prompt` rules).
- `@/` path alias used for module imports.
- Pages inferred from "seven main pages": About, Projects, Skills, Path, Log, Contact plus Home.
- Router includes scroll-reset on page load; production build typechecked and passing.
- Homepage is the flagship: full-screen hero (solid + outlined "TOMIRIS / .EXE"), then marquee, stats grid, mission statement, page-coordinate cards, large closing CTA.

## Open questions & assumptions

- User request was cut off mid-hero spec; remaining pages (names, content, structure) were inferred — confirm if the user intended different pages.
- Projects/skills/blog content is placeholder/illustrative; real portfolio content (projects, timeline, posts, contact details) still needs to be supplied.
- Language selector persists per session? i18n mechanism details (context-based) may need review if translations expand.
- InfinityFree hosting specifics (build output config, base path) not yet addressed.