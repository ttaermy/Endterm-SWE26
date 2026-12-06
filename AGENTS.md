# AGENTS.md

Instructions for future contributors and AI coding agents working on this repository (TOMIRIS.EXE portfolio).

## Design & content invariants

- **Preserve the existing visual identity**: forest/lime/sage/cream/mist palette, Space Grotesk / Inter / JetBrains Mono typography, terminal-inspired motifs, outlined display type, orbit rings, marquee, grain overlay, data-flow connectors. Do not change the theme without explicit permission.
- **Do not rebuild or redesign the homepage** (or any page) without explicit user permission. Iterations must be incremental and preserve existing styling, animations, reusable components, and layout.
- **Do not invent personal facts.** Never add fabricated statistics, achievements, awards, employers, dates, project results, or proficiency percentages. All biographical content must come from verified user-provided information. Never publish age, birthday, grades/GPA, address, phone number, or personal documents.
- **Keep all three languages consistent.** Every visible change (nav, buttons, headings, body text, footers) must be added in EN, RU, and KZ. For case-study dictionaries (`src/i18n/dataWarehouse.ts`, `src/i18n/etlPipeline.ts`), `ru` and `kz` are typed as `typeof en` — TypeScript will fail if a key is missing in any language. Code snippets and tool names stay untranslated.

## Technical conventions

- Stack: React 18 + TypeScript + Vite + Tailwind CSS + React Router + Framer Motion + lucide-react. **Do not add dependencies unless genuinely necessary**; the project is fully static with no backend.
- Import project modules with the `@/` alias (maps to `src/`), e.g. `@/components/Decor`.
- Follow existing patterns: functional components with hooks, Framer Motion scroll reveals (`whileInView` with `viewport={{ once: true }}`), interactive elements as real `<button>`s/`<a>`s with aria attributes where appropriate, external links with `target="_blank"` and `rel="noopener noreferrer"`.
- Keep routes and responsive behavior working. Routes are defined in `src/App.tsx`; unknown paths must render `NotFound`. Case-study routes come before the catch-all `/projects/:projectId`.
- Do not remove or alter the privacy-first contact layout (external links only, no fake form success states).

## Before finishing any change

Run all three checks and fix failures caused by your edits:

```bash
npm run typecheck
npm run lint
npm run build
```

Report actual command results — never claim a check passed unless it was run.

## Supabase

`@supabase/supabase-js` exists in `package.json` but is not used in the source code. Leave it as-is unless the user asks otherwise.

## Do not claim deployment

This site has no verified deployment. Do not describe it as live or publicly accessible.
