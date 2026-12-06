# TESTING.md — Pre-Deployment Test Record (TOMIRIS.EXE)

Date of record: 2026-12-06

**Testing environment disclosure:** This project was developed in a sandboxed environment with **no browser, no screenshot tool, and no ability to execute the site interactively**. Therefore, every test that requires observing rendered behavior in a real browser is marked **NOT TESTED** with the reason stated. Tests that were actually executed (static analysis, automated checks, file inspection, production build) are marked **PASS** with the command or inspection shown. No test result is fabricated.

Related executed checks recorded on 2026-12-06:
- `npm run typecheck` — passed, no errors.
- `npm run lint` — 0 errors, 2 pre-existing `react-refresh/only-export-components` warnings in `src/i18n/LanguageContext.tsx` (existed before this QA pass; unrelated to functionality).
- `npm run build` — succeeded; `dist/` contains `index.html`, hashed assets, and `.htaccess`.

---

## Phase 1 — Routes & Navigation

| ID | What is tested | Steps | Expected | Actual | Status |
|---|---|---|---|---|---|
| T-01 | All 10 defined routes render without errors | Visit `/`, `/about`, `/journey`, `/projects`, `/projects/etl-pipeline`, `/projects/data-warehouse`, `/skills`, `/beyond`, `/contact`; open browser console | Each page renders; no console errors or blank screens | Code inspection confirms all 10 routes are registered in `src/App.tsx` with existing page components; runtime rendering not observable in this environment | NOT TESTED (no browser available) |
| T-02 | Navigation links lead to correct pages | Click each of the 7 navbar items in turn | Each click navigates to the matching page | Code inspection: `Navbar.tsx` maps each nav item to its exact route (`/`, `/about`, `/journey`, `/projects`, `/skills`, `/beyond`, `/contact`); all routes exist in `App.tsx`. Click behavior not observed | NOT TESTED (no browser available) |
| T-03 | Active navigation state is correct | Navigate to each page; check navbar highlight | Current section is highlighted in lime on both desktop and mobile nav | Code inspection: `NavLink` with `isActive` styling is used; `end` is set for `/` so it does not stay highlighted. Visual confirmation not possible | NOT TESTED (no browser available) |
| T-04 | Browser back/forward navigation works | Navigate across several pages; use browser Back/Forward | History moves correctly through visited routes; page content matches | React Router `BrowserRouter` provides standard history integration; not observed in a browser | NOT TESTED (no browser available) |
| T-05 | Scroll position resets on route change | Scroll down on Home, then navigate to About | New page starts scrolled to top | Code inspection: `ScrollToTop` component in `App.tsx` calls `window.scrollTo(0, 0)` on every pathname change. Behavioral confirmation not possible | NOT TESTED (no browser available) |
| T-06 | Unknown routes show the 404 page | Visit `/does-not-exist` and `/projects/unknown-slug` | Dedicated 404 page (orbit ring, "PAGE OUT OF ORBIT", return-home action); unknown project slug shows "artifact not found" state | Code inspection: `path="*"` renders `NotFound.tsx`; `ProjectDetail.tsx` renders its unknown-project state for any slug except `data-warehouse`. Rendering not observed | NOT TESTED (no browser available) |
| T-07 | Project cards open correct case studies | On `/projects`, click both project rows | Row 1 → `/projects/etl-pipeline` (ETL case study); row 2 → `/projects/data-warehouse` (case study) | Code inspection: `Projects.tsx` links use `p.slug` from the dictionary; `etl-pipeline` and `data-warehouse` slugs both match dedicated routes registered before the catch-all. Click-through not observed | NOT TESTED (no browser available) |

## Phase 2 — Language Switching

| ID | What is tested | Steps | Expected | Actual | Status |
|---|---|---|---|---|---|
| T-08 | All content translated on every route (EN/RU/KZ) | Switch language on each page; review headings, labels, buttons, body text | No visible English remains on RU/KZ pages (except code snippets, tool names, and technical identifiers, which stay untranslated by design) | Code inspection: compiler-enforced dictionaries — `ru` and `kz` are typed as `typeof en` in all three dictionary modules, so a missing key fails the typecheck (which passes). RU/KZ visual review not performed | NOT TESTED visually; typecheck PASS |
| T-09 | Language switch preserves current route | Navigate to a deep page (e.g. `/journey`), switch EN → RU → KZ | URL stays on `/journey`; only text changes | Code inspection: language switch only calls `setLang`; no navigation is triggered, so the route cannot change. Behavioral confirmation not possible | NOT TESTED (no browser available) |
| T-10 | Consistency of facts and dates across languages | Compare personal facts (school name, 2024 enrollment, coursework, projects, links) in EN, RU, KZ dictionaries | Same verified facts in all three; no conflicting dates or claims | Code inspection PASS: 2024 enrollment, Gymnasium No. 56 (translated names), identical coursework lists, identical skills groups, identical contact links in all three dictionaries | PASS (code inspection) |

## Phase 3 — Responsive & Visual

| ID | What is tested | Steps | Expected | Actual | Status |
|---|---|---|---|---|---|
| T-11 | No horizontal overflow at 1440/1280/768/390/360 px widths | Open every route at each width; check for horizontal scrollbar | No horizontal overflow anywhere | Code inspection: `overflow-x: hidden` on body, fluid `vw`-based hero typography, responsive grids (`grid-cols-1 → md: → lg:`) throughout. Pixel-level overflow not measurable without a browser | NOT TESTED (no browser available) |
| T-12 | Mobile navigation works on small screens | At 390×844 and 360×800, open the hamburger menu and navigate | Menu opens; all 7 items visible and tappable; menu closes after selection | Code inspection: hamburger visible below `lg`, `AnimatePresence` panel, every item closes the menu via `onClick`. Touch behavior not observed | NOT TESTED (no browser available) |
| T-13 | Schema diagram and code blocks usable on mobile | Open `/projects/data-warehouse` and `/projects/etl-pipeline` at 390 px | Diagram falls back to stacked layout; code panels scroll horizontally, not off-screen | Code inspection: DW page has a mobile connector/button layout; all code panels use `overflow-x-auto`. Rendering not observed | NOT TESTED (no browser available) |

## Phase 4 — Accessibility & Usability

| ID | What is tested | Steps | Expected | Actual | Status |
|---|---|---|---|---|---|
| T-14 | Keyboard navigation and visible focus | Tab through navbar, language buttons, project rows, expandable panels, external links | Every control reachable; visible lime focus ring on the focused element | Code inspection PASS: global `:focus-visible` outline (2px lime) added in `src/index.css`; all interactive elements are native `button`/`a` elements. Keyboard walk not performed | NOT TESTED visually; focus style PASS (code inspection) |
| T-15 | Accessible names for interactive controls | Inspect aria attributes of icon-only and stateful buttons | Menu button has `aria-label` + `aria-expanded`; language buttons have `aria-pressed`; expandable panels use `aria-expanded` | Code inspection PASS: all confirmed present in `Navbar.tsx`, ETL stage panels, and DW query/table buttons | PASS (code inspection) |
| T-16 | Reduced-motion preference respected | Enable OS "reduce motion"; load pages and scroll | Decorative animations disabled | Code inspection PASS: `prefers-reduced-motion: reduce` media query disables orbit, float, blink, dataflow, pulse, and grain animations in `src/index.css`. Behavioral confirmation not possible | NOT TESTED visually; CSS PASS (code inspection) |
| T-17 | No misleading controls or fake functionality | Review all interactive elements site-wide | Nothing looks clickable without acting; contact page has no fake form | Code inspection PASS: fake form removed earlier; Beyond cards are non-interactive (no cursor-pointer, no links); all links either internal routes or real external profiles | PASS (code inspection) |

## Phase 5 — External Links & Production

| ID | What is tested | Steps | Expected | Actual | Status |
|---|---|---|---|---|---|
| T-18 | External links point to correct profiles with safe attributes | Hover/inspect GitHub and LinkedIn links on Contact (and notebook links on case pages) | Correct URLs; `target="_blank"` + `rel="noopener noreferrer"` | Code inspection PASS: `github.com/ttaermy`, `linkedin.com/in/ttulebayeva`, `github.com/ttaermy/Data-Science/blob/main/ETL.ipynb` — all with safe target/rel. Live destinations not visited | PASS (code inspection); live-URL reachability NOT TESTED |
| T-19 | Production build succeeds and emits deployable output | Run `npm run build` | Build completes; `dist/` contains `index.html`, hashed assets, `.htaccess` | Executed: build succeeded in ~3.5 s; `dist/.htaccess` confirmed present; no `_redirects` emitted | PASS (executed) |
| T-20 | Deep-link fallback config for Apache (InfinityFree) | Inspect `public/.htaccess`; confirm it is copied to `dist/` during build | Rewrite rules preserve existing files/directories and route everything else to `index.html`; no loops | Code inspection PASS: conditions check `-f`/`-d` before rewriting to `index.html`; Vite copies `public/` contents verbatim into `dist/`. Behavior on the live InfinityFree server NOT verified | PASS (config/inspection); live host NOT TESTED |
| T-21 | Asset paths work at domain root | Inspect built `index.html` | Relative/hashed asset paths (`/assets/...`) consistent with root deployment | Code inspection PASS: Vite default base `/`, assets referenced as `/assets/index-*.js/css`. Actual serving from a host not verified | PASS (code inspection); live host NOT TESTED |

---

## Summary

- **Executed and passed:** T-10, T-15, T-16 (CSS), T-17, T-18 (inspection), T-19, T-20 (config), T-21 (inspection), plus the three automated checks (typecheck, lint, build).
- **Not tested (no browser available in this environment):** T-01–T-09 (rendering/navigation/language behavior), T-11–T-14 (responsive/visual/keyboard walks), live-host behavior in T-18/T-20/T-21.
- **Risk note:** The browser-dependent tests above are the standard acceptance checks for this site and should be executed in a real browser (locally via `npm run dev` / `npm run preview`, or after upload) before the submission is finalized. Nothing in this record should be cited as browser-verified.
