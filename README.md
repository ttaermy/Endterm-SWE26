# TOMIRIS.EXE — Personal Digital Universe

An immersive, trilingual personal portfolio for Tomiris — Information Systems undergraduate student at KBTU (Almaty, enrolled 2024) and aspiring Data Scientist. The site presents her background, academic journey, projects, and skills through a futuristic, terminal-inspired "digital universe" interface.

## Purpose

This project was created as a final submission for a Software Engineering course (TSIS). Its goals:

- Present verified, factual personal and academic information only — no invented achievements, statistics, or dates.
- Demonstrate a complete, responsive, accessible React single-page application with full multilingual support (EN / RU / KZ).
- Showcase two documented GitHub projects (ETL Pipeline, Data Warehouse) as interactive technical case studies.

## Main Features

- **Seven-section navigation** in a fixed order: HOME, ABOUT, JOURNEY, PROJECTS, SKILLS, BEYOND, CONTACT.
- **Full trilingual support** — every visible element (navigation, buttons, page content, footers) available in English, Russian, and Kazakh, with compiler-enforced translation completeness for dedicated per-page dictionaries.
- **Interactive case-study pages** for two real GitHub projects:
  - `/projects/etl-pipeline` — ETL Pipeline for Data Processing: clickable three-stage pipeline (Extract → Transform → Load), real notebook code, incremental loading walkthrough, reliability and limitations sections.
  - `/projects/data-warehouse` — Data Warehouse Design & Analysis: interactive star-schema diagram, expandable SQL query explanations, SCD Type 2 timeline.
- **Honest, privacy-first content**: no fake statistics, no fabricated blog posts, no functional contact form; the contact page links to real external profiles and includes a privacy statement.
- **Animations and micro-interactions**: scroll-triggered reveals, animated dashed data-flow connectors, orbit rings, marquee, blinking-cursor accents (Framer Motion + custom CSS keyframes).
- **Custom 404 page** with return-home action.
- **Responsive design** across mobile, tablet, and desktop breakpoints.

## Technology Stack

Based on `package.json`:

| Layer | Technology |
| --- | --- |
| UI library | React 18 |
| Language | TypeScript 5 |
| Build tool | Vite 7 |
| Routing | React Router DOM 7 |
| Animations | Framer Motion 15 |
| Icons | lucide-react |
| Styling | Tailwind CSS 3 (custom forest/lime palette, Space Grotesk / Inter / JetBrains Mono) |
| Linting | ESLint 9 + typescript-eslint |
| Other | PostCSS, Autoprefixer, @vitejs/plugin-react |

**Note on Supabase:** `@supabase/supabase-js` is listed in `package.json` dependencies but is **not used anywhere in the source code** (no imports or references in `src/`). The site is fully static with no backend calls. The dependency could be removed, but per submission rules it is left as-is.

## Project Structure

```
.
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── eslint.config.js
├── dist/                  # production build output
└── src/
    ├── main.tsx           # entry point
    ├── App.tsx            # router + layout (Navbar, Footer, routes)
    ├── index.css          # Tailwind + custom keyframes (dataflow, grain, blink, etc.)
    ├── components/
    │   ├── Decor.tsx      # shared decorative components (SectionLabel, HeroUniverse, etc.)
    │   ├── Navbar.tsx     # fixed nav + language selector + mobile menu
    │   └── Footer.tsx
    ├── i18n/
    │   ├── LanguageContext.tsx  # language context + main EN/RU/KZ dictionary
    │   ├── dataWarehouse.ts     # per-page dictionary (Data Warehouse case study)
    │   └── etlPipeline.ts       # per-page dictionary (ETL case study)
    └── pages/
        ├── Home.tsx
        ├── About.tsx
        ├── Journey.tsx
        ├── Projects.tsx
        ├── ProjectDetail.tsx   # shared placeholder for unknown project slugs
        ├── EtlPipelineCase.tsx
        ├── DataWarehouseCase.tsx
        ├── Skills.tsx
        ├── Beyond.tsx
        ├── Contact.tsx
        └── NotFound.tsx
```

## Installation and Local Development

Requires Node.js (18 or later recommended).

```bash
npm install       # install dependencies
npm run dev       # start dev server (Vite, default http://localhost:5173)
```

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| Dev | `npm run dev` | Start Vite dev server with hot reload |
| Build | `npm run build` | Production build (outputs to `dist/`) |
| Lint | `npm run lint` | Run ESLint across the project |
| Typecheck | `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| Preview | `npm run preview` | Serve the production build locally |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/journey` | Academic Journey |
| `/projects` | Projects list |
| `/projects/etl-pipeline` | ETL Pipeline case study |
| `/projects/data-warehouse` | Data Warehouse case study |
| `/projects/:projectId` | Shared placeholder (unknown slugs render an "artifact not found" state) |
| `/skills` | Skills |
| `/beyond` | Beyond the Screen (interests) |
| `/contact` | Contact |
| `*` (any unmatched) | 404 |

## Language Switching (EN / RU / KZ)

- `src/i18n/LanguageContext.tsx` defines a React context (`LanguageProvider`, `useLang`) holding the current language and a translated dictionary (`dict: Record<Lang, typeof en>`).
- The language selector in the Navbar switches `lang`, and every page reads text from `dict[lang]`.
- Two case-study pages use dedicated typed dictionary modules (`src/i18n/dataWarehouse.ts`, `src/i18n/etlPipeline.ts`). Russian and Kazakh objects are typed as `typeof en`, so a missing key in any language fails the TypeScript check — translation completeness is enforced at compile time.
- Code snippets, table names, and tool names stay untranslated by design.

## Build and Static Deployment (InfinityFree)

The site is fully static — no server code is needed.

1. Build the production bundle:
   ```bash
   npm run build
   ```
2. This generates a `dist/` folder containing `index.html`, static assets, and a `_redirects` file.
3. Upload the **contents** of `dist/` (not the folder itself) to the `htdocs` directory of your InfinityFree account via FTP or their file manager.
4. Because routing is client-side (`BrowserRouter`), deep links like `/journey` require the host to serve `index.html` for unknown paths. A `_redirects` file is included in `dist/`, but InfinityFree uses Apache `.htaccess`, not Netlify-style `_redirects` — so you may need an `.htaccess` rewrite rule for deep links to work. Without it, direct navigation to deep links shows a 404; navigating from the home page works normally.

## Known Limitations

- **No backend / contact form.** The contact section does not send messages — it only displays links to external profiles (GitHub, LinkedIn). There is no email delivery or message storage.
- **Deep links need server rewrites.** As noted above, InfinityFree (Apache) requires an `.htaccess` rule for client-side routes to resolve on direct entry.
- **Supabase dependency is unused** (present in `package.json`, absent from source code).
- **No visual/browser testing was performed** for this documentation pass; verification is code inspection plus automated checks only.
- **Two pre-existing ESLint warnings** remain in `src/i18n/LanguageContext.tsx` (react-refresh rule), unrelated to site functionality.

## Professional Links

- **GitHub:** [github.com/ttaermy](https://github.com/ttaermy)
- **LinkedIn:** [linkedin.com/in/ttulebayeva](https://www.linkedin.com/in/ttulebayeva)
