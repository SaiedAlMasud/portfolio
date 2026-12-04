# Progress Log — Portfolio Redesign

Source of truth: `SPEC.md`. Rules: `AGENTS.md`. Keep this file under 200 lines.

## Phase checklist (SPEC §8)

- [x] **Phase 0** — Review old site + `AGENTS.md`, create `PROGRESS.md` (documentation only) — *approved*
- [x] **Phase 1** — Configure existing Vite + React project: Tailwind (Vite plugin), folder structure (`src/components|sections|data|hooks`), data files, theme toggle — *build + lint pass*
- [x] **Phase 2** — Navbar + all sections as static, responsive layouts — *build + lint pass, screenshots verified 360/768/1440 × dark/light*
- [ ] **Phase 3** — Smooth scroll (Lenis) + section animations, one or two sections at a time (GSAP/ScrollTrigger + Motion)
- [ ] **Phase 4** — 3D hero scene (R3F + drei) with fallback, lazy-loaded
- [ ] **Phase 5** — Responsive, accessibility, reduced-motion, performance pass (Lighthouse 85+ perf / 90+ a11y+SEO mobile)
- [ ] **Phase 6** — SEO, production build, Vercel + domain checklist (`saiedalmasud.me`)

**Current status:** Phase 2 complete, awaiting review. `npm run build` and `npm run lint` pass. Phase 1 was committed by the user; Phase 2 changes are uncommitted on `redesign`.

## Decisions so far

- Stack per SPEC §2: Vite + React 19 **JavaScript**, Tailwind (Vite plugin), GSAP + ScrollTrigger, Motion, Lenis, React Three Fiber + drei, lucide-react. No backend, no router, **no contact form**.
- Old site is reference for **content and assets only** — not design or code structure.
- Where SPEC and the old site disagree, SPEC wins (AGENTS.md).
- **Accent color approved:** `#00D4FF` in dark mode, `#0E7490` in light mode (SPEC §4 requirement satisfied).
- **DriveFleet links approved and enabled** (replaces the old "hide both buttons" rule): GitHub `https://github.com/SaiedAlMasud/DriveFleet-Client`, Live `https://saied-al-masud-drivefleet.vercel.app/`. SPEC.md updated accordingly.
- **Typography decided (user):** Space Grotesk for headings, Inter for body, self-hosted via `@fontsource/*` latin subsets (no Google Fonts CDN).
- Assets copied into `public/` (done, Phase 2): `profile.png`, `recipehub.png`, `drivefleet.png`, `DPA.png`, `SAIED AL MASUD CV.pdf`.

## Phase 2 notes (done)

- **Files:** `src/components/layout/{Navbar,Footer}.jsx`, `src/components/ui/{Section,LinkButton,SocialIcons}.jsx`, `src/sections/{Hero,About,Skills,Experience,Projects,Education,Contact}.jsx`, rewritten `App.jsx`. All copy comes from `src/data/site.js` (added `moreBlocks` labels; `contact` is now an array with labels/values).
- **Navbar (SPEC §4):** sticky, active-section highlight (IntersectionObserver, resets at hero), scroll progress bar (plain scroll listener — no animation libraries), Resume download, theme toggle, mobile menu below 1024px (opens/closes on click and Escape, `aria-expanded`/`aria-controls`).
- **Breakpoints:** desktop nav links ≥1024px; hamburger below. Sections stack on mobile, grids at `sm`/`md`/`lg`.
- **Verification (headless Chrome, final build):** 360/768/1440 × dark/light — no horizontal overflow, no console errors, all 5 images load, fonts render (h1 computed = Space Grotesk), theme toggle persists across reload with no flash, Resume href `/SAIED AL MASUD CV.pdf`.
- **Bugs found & fixed during verification:** footer Email icon missing (only brand icons were mapped); mobile menu panel translucent (hero text bled through → opaque `bg-bg`); active nav link stayed stale after scrolling back to hero (now observes `#hero` and clears).
- No scroll animations or 3D yet (deferred to Phases 3–4), per scope.

## Phase 1 notes (done)

- Installed `tailwindcss` + `@tailwindcss/vite` (v4.3.5, supports Vite 8) and `lucide-react` (v1.87.0, React 19). Animation/3D deps (GSAP, Motion, Lenis, three, R3F, drei) come with their phases.
- `vite.config.js`: added the Tailwind plugin. `index.html`: inline pre-paint script reads `localStorage.theme`, default dark, no flash.
- `src/index.css`: Tailwind v4 import, `.dark` custom variant, theme tokens (`--bg/--text/--accent`), exposed as utilities `bg-bg`, `text-accent`, `border-border`, … Focus-visible outline uses the accent.
- Accent per approval: dark `#00D4FF`, light `#0E7490`. Dark bg `#121214`, light bg off-white `#fafaf9`.
- Structure created: `src/components/{layout,ui,three}`, `src/sections/`, `src/data/`, `src/hooks/` (empty dirs have `.gitkeep`).
- `src/data/site.js`: all SPEC §6 content (nav, hero, about, skills, experience, projects incl. approved DriveFleet links, education, certs, contact). No content in JSX.
- `src/hooks/useTheme.js` (module store via `useSyncExternalStore`) + `src/components/ui/ThemeToggle.jsx` (lucide Sun/Moon).
- Removed Vite starter boilerplate: counter `App.jsx`, `App.css`, `src/assets/` starter images (deletions are staged in git).
- `eslint.config.js`: added `Old porfolio` to ignores — it was being linted and failing (12 errors in the old site's `script.js`). Reference-only folder, never edited.

## Useful findings from the old site

- Files: `Old porfolio/index.html` (880 lines), `css/style.css` (1846 lines), `js/script.js` (639 lines), `assets/` as listed above. Nothing else (no `robots.txt`, no `sitemap.xml`).
- **Sections in old site:** hero, about, skills, projects (+ modal), education, contact (+ form), footer. **No Experience section** — that is new in SPEC.
- **Nav links (old):** About, Skills, Projects, Education, Contact + Resume download. SPEC adds Experience and a theme toggle.
- **Old tech:** vanilla JS, AOS, GSAP 3.12.5 CDN, Typed.js, Vanilla Tilt, EmailJS, canvas particles, custom cursor. New build keeps GSAP/ScrollTrigger but replaces AOS/Typed/Tilt/EmailJS with Motion + R3F.
- **Old theme:** dark-only, slate `#0F172A`, accent cyan `#00D4FF` + indigo gradient, fonts Inter + Space Grotesk (Google Fonts). SPEC wants soft-black `#121214` dark, off-white light, one accent, no flash of wrong theme.
- **Old CSS has no `prefers-reduced-motion` support** — SPEC §5 requires it; must be added from scratch.
- **Old SEO gaps:** `og:url` points to `saiedalmasud.dev` (SPEC: `saiedalmasud.me`); og/twitter images are relative paths (SPEC: absolute URLs); no canonical, no favicon file (inline SVG data URI), no robots/sitemap.
- **Projects in old HTML:** RecipeHub, DriveFleet, Doctor Appointment System (live); QurbaniHat and Game Mart are commented out. Modal data in `js/script.js` holds DriveFleet links — **approved for use** (see Decisions).
- Old `js/script.js` contains EmailJS service/template/public keys. SPEC has no contact form — **do not copy these credentials**.
- Old hero/about copy says "CSE undergraduate", "Available for Internship" — outdated vs SPEC (now Trainee Software Engineer at Pridesys IT Ltd, Oct–Dec 2026).
- Old About stats counters ("3 Years Coding", "12 Projects Built", "15+ Technologies") are unverifiable numbers — **do not carry over** (Content Integrity rule).

## Known issues / conflicts (need your call)

1. ~~Branch~~ **Resolved:** Phase 0 approved; current state committed on `redesign` (`2976ef2`), working tree clean.
2. ~~AGENTS.md review~~ **Resolved:** `Old porfolio/` protection already present in *Git & Asset Safety*; added a *Content Integrity* rule against copying secrets or unverifiable numbers from the old site.
3. ~~SPEC empty `##` heading~~ **Resolved:** removed.
4. ~~Old `og:url` domain~~ **Resolved:** SPEC wins; old domain must not be reused (Phase 6 SEO).
5. ~~Fonts~~ **Resolved:** Space Grotesk headings / Inter body, self-hosted with @fontsource (user decision).

## Next step

Phase 3: install Lenis + GSAP + Motion, wire smooth scroll, then add section animations two at a time (start with Hero + About), keeping the `prefers-reduced-motion` guard in mind. Note: `<title>` is still "portfolio" — SEO tags come in Phase 6.
