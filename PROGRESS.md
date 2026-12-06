# Progress Log — Portfolio Redesign

Source of truth: `SPEC.md`. Rules: `AGENTS.md`. Keep this file under 200 lines.

## Phase checklist (SPEC §8)

- [x] **Phase 0** — Review old site + `AGENTS.md`, create `PROGRESS.md` (documentation only) — *approved*
- [x] **Phase 1** — Configure existing Vite + React project: Tailwind (Vite plugin), folder structure (`src/components|sections|data|hooks`), data files, theme toggle — *build + lint pass*
- [x] **Phase 2** — Navbar + all sections as static, responsive layouts — *build + lint pass, screenshots verified 360/768/1440 × dark/light*
- [x] **Phase 3** — Smooth scroll (Lenis) + section animations, one or two sections at a time (GSAP/ScrollTrigger + Motion)
  - [x] **Phase 3A** — Lenis + ScrollTrigger sync, shared reduced-motion hook, Hero/About/Skills animations — *build + lint pass, headless Chrome verified*
  - [x] **Phase 3B** — Experience, Projects, Education, Contact animations — *build + lint pass, headless Chrome + keyboard verified*
- [x] **Phase 4** — 3D hero scene (R3F + drei) with fallback, lazy-loaded — *build + lint pass, headless Chrome verified*
- [x] **Phase 5** — Responsive, accessibility, reduced-motion, performance pass (Lighthouse 85+ perf / 90+ a11y+SEO mobile) — *Lighthouse 100/100/100/100 mobile and desktop, build + lint pass*
- [x] **Phase 6** — SEO, production build, Vercel + domain checklist (`saied-al-masud-portfolio.vercel.app`) — *Lighthouse 96–99/100/100/100 mobile, 100/100/100/100 desktop; build + lint pass; links checked*
- [x] **Post-Phase 6** — Vercel URL switch, GitHub Actions CI/CD, Vitest smoke tests — *lint, 14 tests and build pass*

**Current status:** Post-Phase 6 update complete, awaiting review. `npm run lint`, `npm test` (14 tests) and `npm run build` pass on `redesign`. The URL switch and CI/CD changes are uncommitted; nothing has been pushed, merged or deployed.

## Decisions so far

- Stack per SPEC §2: Vite + React 19 **JavaScript**, Tailwind (Vite plugin), GSAP + ScrollTrigger, Motion, Lenis, React Three Fiber + drei, lucide-react. No backend, no router, **no contact form**.
- Phase 3A installed: `lenis` 1.3.30, `gsap` 3.15.1, `motion` 14.14.0 (imported from `motion/react`).
- Phase 4 installed: `three` 0.187.0, `@react-three/fiber` 9.8.2, `@react-three/drei` 10.7.9 (React 19 peers; no external models/textures).
- Old site is reference for **content and assets only** — not design or code structure.
- Where SPEC and the old site disagree, SPEC wins (AGENTS.md).
- **Accent color approved:** `#00D4FF` in dark mode, `#0E7490` in light mode (SPEC §4 requirement satisfied).
- **DriveFleet links approved and enabled** (replaces the old "hide both buttons" rule): GitHub `https://github.com/SaiedAlMasud/DriveFleet-Client`, Live `https://saied-al-masud-drivefleet.vercel.app/`. SPEC.md updated accordingly.
- **Typography decided (user):** Space Grotesk for headings, Inter for body, self-hosted via `@fontsource/*` latin subsets (no Google Fonts CDN).
- Assets copied into `public/` (done, Phase 2): `profile.png`, `recipehub.png`, `drivefleet.png`, `DPA.png`, `SAIED AL MASUD CV.pdf`.

## Post-Phase 6: Vercel URL switch and CI/CD (done)

- **URL switch:** canonical, OG, Twitter, `sitemap.xml`, `robots.txt`, `SPEC.md`, `src/data/site.js` and `DEPLOYMENT.md` now use `https://saied-al-masud-portfolio.vercel.app`. The social preview image was regenerated at 1200×630 with the new URL (no old domain in the artwork). `DEPLOYMENT.md` now describes replacing the old site inside the same Vercel project, so there is no DNS or custom-domain step.
- **CI/CD:** `.github/workflows/deploy.yml` runs on push to `main` (plus `workflow_dispatch`): Node 22 with npm cache → `npm ci` → `npm run lint` → `npm test` → `vercel pull` → `vercel build --prod` → `vercel deploy --prebuilt --prod` → curl check of the live URL with a title assertion. A concurrency group prevents overlapping production deploys.
- **Secrets:** `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` are referenced only as `${{ secrets.* }}`; no values are stored in the repo. `.vercel/` is in `.gitignore`.
- **Auto-deploy off:** `vercel.json` sets `git.deploymentEnabled: false`, so Vercel's Git integration does not create a second deployment on every push; only the Action deploys.
- **Tests:** Vitest 5.1.2 (`npm test`, `tests/smoke.test.js`, 14 tests) covers the section data and education dates, the canonical/OG/Twitter URLs and absence of the retired domain, sitemap/robots, the 1200×630 OG image, the CV PDF, `.gitignore`, `vercel.json` and the workflow steps/secrets.
- **Verification:** `npm run lint`, `npm test` and `npm run build` pass. No push, merge or deploy was performed.

## Documentation: README rewrite (done)

- Replaced the Vite starter `README.md` with a 136-line project README: live URL, features, version-pinned stack table (from `package.json`), Phase 6 Lighthouse results labeled as the 5 Dec 2026 local production-build measurement, `npm ci` + existing scripts only, `src/`/`public/`/`tests/`/`.github/` tree, `src/data/site.js` customization notes, the lint → test → deploy jobs and the three secret names, accessibility notes, contact links and license.
- No app code, configs or tests were changed. `npm run lint` and `npm run build` pass.
- **TODO for you:** the repo has no `LICENSE` file, so the README says "All rights reserved" and carries a TODO — pick a license if you want one.
- `Old porfolio/` is mentioned in one line as a reference only. No secrets, IDs or local paths included.

## Phase 6 notes (done)

- **SEO (`index.html`):** title "Saied Al Masud | Full-Stack Developer", meta description, canonical `https://saied-al-masud-portfolio.vercel.app/` (switched from the planned custom domain in the follow-up), Open Graph (type, site name, URL, title, description, 1200×630 image with type/width/height/alt, locale), Twitter `summary_large_image` with title/description/image/alt, author and theme-color. Every image URL is absolute.
- **New public files:** `og-image.png` (1200×630, 219 kB) composed in headless Chrome from `profile.webp`, the site's Space Grotesk/Inter fonts and the hero copy; `favicon.svg` replaced the Vite starter with a branded cyan "S" mark; `sitemap.xml` contains the single canonical URL with `lastmod` 2026-12-05; `robots.txt` now points to the sitemap.
- **Education:** BSc period changed from "2022 to Present" to "2022 to 2026" in `src/data/site.js` and `SPEC.md`. No other current-student wording remains in the site (the only "Students" match is the ESAB organisation name).
- **Link check (production build):** 25 anchors, all 11 in-page targets exist. The CV `/SAIED AL MASUD CV.pdf` returns 200 `application/pdf` (121,392 bytes); robots, sitemap, OG image, favicon and WebP assets all return 200 with correct content types. External: GitHub profile, DriveFleet repo and DriveFleet live 200; LinkedIn returns 999 to automated clients (valid profile URL); RecipeHub's old GitHub URL was a 404 and was corrected to the verified `RecipeHub---Client` repo (200). Direct requests to the RecipeHub live URL timed out from this sandbox, but the site is live when read through an external reader — confirm it from a normal network before launch.
- **Lighthouse (production preview):** mobile **96–99 / 100 / 100 / 100** across runs (LCP 1.0–1.1 s, TBT 120–210 ms, CLS 0), desktop **100 / 100 / 100 / 100** (LCP 0.3 s, TBT 50 ms). SEO audits `document-title`, `meta-description`, `canonical` and `robots-txt` all pass; no accessibility or best-practice failures.
- **Deployment:** `DEPLOYMENT.md` documents Vercel build settings (Vite preset, `npm ci`, `npm run build`, output `dist`, Node 22.x), link/OG/Search Console checks and rollback. The original domain-swap plan was replaced by the CI/CD and same-URL deployment update above.

## Phase 5 notes (done)

- **Lighthouse (production build via `npm run preview`; real runs, not estimates):**
  - Mobile before **94 / 100 / 100 / 83** (perf/a11y/best-practices/SEO), LCP 2.8 s, TBT 140 ms, 1,990 KiB → after **100 / 100 / 100 / 100**, LCP 1.1 s, TBT 70–80 ms, 334 KiB.
  - Desktop before **100 / 96 / 100 / 83** (About contrast failed), LCP 0.7 s, 3,007 KiB → after **100 / 100 / 100 / 100**, LCP 0.3 s, TBT 20 ms, 562 KiB.
  - A few points of run-to-run variance: earlier after-change mobile runs scored 99 and 96; the final run scored 100. Every run was above the SPEC §5 targets.
- **Bundle:** entry chunk 536 kB → 41.4 kB (13.4 kB gzip). Initial JS is now ~485 kB min / ~164 kB gzip across five cacheable chunks: react 218.2 (68.2 gzip), gsap 113.3 (44.5), motion 89.4 (31.9), lenis 22.2 (6.2), app 41.4 (13.4). three/R3F/drei remain fully lazy (HeroScene + three-vendor only load after idle). `chunkSizeWarningLimit` was not changed and the build is warning-free.
- **Splitting:** Rolldown `build.rolldownOptions.output.codeSplitting.groups` in `vite.config.js` for react/gsap/motion/lenis, plus `three-vendor` with `maxSize: 420000`. Motion `motion.*` components were replaced with `m.*`, and `LazyMotion features={domAnimation}` was added in `App.jsx` — `m` does not apply spring styles without it. This cut the Motion chunk from 141.0 kB to 89.4 kB (47.4 → 31.9 gzip).
- **Images:** `profile.webp` (13.4 kB) and 640/1280 WebP versions of all three project screenshots; explicit `width`/`height`, `srcSet`/`sizes`, `loading="lazy"` below the fold, and a hero `preload` + `fetchpriority="high"`. Project PNGs no longer ship in the initial page weight (~2.5 MB → ~260 kB); originals stay in `public/` for future social images.
- **Accessibility:** About un-highlighted words are now 0.6 opacity of `text-text` instead of 0.3 of muted: measured 6.66:1 dark / 4.81:1 light. Added a keyboard skip link (`data-skip-link`) that focuses `<main id="main-content" tabIndex={-1}>`; the mobile menu focuses its first link on open and returns focus to the toggle on Escape and on link activation. Pinned project links are scrolled into view when focused. Automated scan checked 102 text nodes per theme with 0 AA failures; heading order H1 → H2 → H3 verified.
- **Layout:** no horizontal overflow at 360, 768, 1024, 1366 and 1440 px. Fixed a 768 px overflow (Experience timeline card) with `overflow-x-clip` on App and Experience. About's pinned photo is capped at `max-h-[calc(100vh_-_20rem)]`: section is 602 px tall at 1366×650 (was 828) and 720 px at 1024×768; Projects pin is 603 px. No animations were removed.
- **Reduced motion:** global `prefers-reduced-motion` CSS guard for transitions/hover, on top of the existing JS checks. Verified: no Lenis class, no pins, content at full opacity, no 3D chunk request.
- **Verification:** headless Chrome + CDP at 360/768/1024/1440/1366×650, both themes, real Tab/Enter/Escape events, `.webp` `currentSrc` after scrolling, and live pointer-move tests of the Skills tilt and Contact magnetic effects. `npm run lint` and `npm run build` pass.
- **Phase 6 leftovers (all completed in Phase 6):** `<title>` was still "portfolio", and canonical, OG/Twitter tags with absolute URLs/images, `sitemap.xml` and the social-preview image were not done. `meta description` and `robots.txt` were added in Phase 5 only to satisfy the SEO target.

## Phase 4 notes (done)

- **Files:** `src/components/three/{HeroScene,HeroBackdrop,HeroFallback}.jsx`, `src/hooks/useHeroSceneMode.js`, plus `Hero.jsx` (`isolate`/`overflow-hidden` section, content at `z-10`), `index.css` (backdrop mask) and an `App.jsx` comment.
- **Scene:** 1,400-point particle shell (`drei` `Points` + `PointMaterial`) around a slowly turning wireframe icosahedron; no lights, models or textures. Cursor parallax uses one passive `pointermove` listener with damped rotation/position, skipped on `(hover: none)` touch devices. Accent color comes from the `--accent` CSS token, so dark/light switch the material color (uniforms verified in both themes).
- **Layering/readability:** backdrop is `pointer-events-none`, absolute and `z-0`; the hero grid is `relative z-10`. A CSS mask keeps the art out of the copy (vertical fix on mobile, horizontal at ≥768px) and a bottom gradient blends it into the next section.
- **Lazy loading:** `React.lazy` chunk is requested only after `load` + `requestIdleCallback` (600ms fallback), and only when capability checks pass. The static SVG shows immediately and cross-fades into the canvas on its first painted frame. Chunk failure resolves to an empty component (fallback stays); runtime WebGL errors hit an error boundary.
- **Pause:** `frameloop` is `'always'` only while the hero is in view (IntersectionObserver, 120px margin) and the tab is visible; `'never'` otherwise. Delta is clamped to 0.05s so resuming does not jump.
- **Static fallback paths:** reduced motion, no WebGL, viewport <768px, `saveData`/2G-3G, `deviceMemory < 4`, `hardwareConcurrency ≤ 2`, and scene/load errors. None of them download the 3D chunk.
- **DPR:** capped at `[1, 1.5]`; scene renders on the right 62% of the hero on desktop.
- **Build:** main JS 536.49 kB (179.40 kB gzip), lazy `HeroScene` chunk 922.95 kB (244.15 kB gzip), CSS 23.90 kB (5.54 kB gzip). three/R3F/drei are fully out of the initial bundle. Vite still warns about both chunks; deeper splitting stays in Phase 5.
- **Verification (headless Chrome + SwiftShader WebGL, production build):** 1440/768/390 × dark/light. Draw-call instrumentation: ~126 draws/700ms live, 0 when the hero is off screen, 0–3 during the tab-hidden transition, resumes on return. DPR at deviceScaleFactor 2 = 1.499. At DOMContentLoaded the h1 is visible with 0 `HeroScene` requests; after idle the chunk loads and the canvas fades in. Reduced motion, 2GB `deviceMemory`, 390px viewport, disabled WebGL and an aborted chunk all keep the static fallback and download no 3D chunk. Cursor parallax changes rendered pixels; theme toggle changes the material color. Hero buttons still click through (backdrop ignores pointer events).

## Phase 3A notes (done)

- **Files:** `src/hooks/useSmoothScroll.js` (Lenis + ScrollTrigger sync), `src/hooks/useReducedMotion.js` (shared `matchMedia` store), `Hero.jsx`, `About.jsx`, `Skills.jsx`, `App.jsx` (calls the hook), `Section.jsx` (accepts `ref`), `index.css` (Lenis CSS + scroll-behavior rules).
- **Smooth scroll:** Lenis scrolls the real window, so the Phase 2 scroll progress bar and IntersectionObserver active highlight still work unchanged. GSAP ticker drives `lenis.raf`, `lenis.on('scroll', ScrollTrigger.update)` keeps pins/scrubs in sync. Lenis is destroyed and ticker callbacks/lagSmoothing removed on unmount.
- **Anchors:** custom delegated click handler (not Lenis `anchors`) scrolls to the element's untransformed `offsetTop` (pin-spacer aware), offset `80px`, and pushes the hash. Fixes links landing mid-pin after About is released.
- **Reduced motion:** `useReducedMotion` guards Lenis and every animation. With `reduce`: no `.lenis` class, no pin/parallax/GSAP transforms, content at full opacity.
- **Hero:** staggered name/title/copy/buttons/socials reveal, photo fade/scale, then scrub parallax (text 5%, photo 10%). Transform/opacity only.
- **About:** desktop ≥1024 pin (`end: '+=120%'`) with word-by-word opacity highlight + photo depth; below 1024 no pin, simple rise reveal. Copy is split into word spans at render, not changed. Pinning disabled on mobile/tablet.
- **Skills:** GSAP depth fly-in (z/y/scale stagger) on first view; Motion pointer tilt on hover (mouse only). GSAP animates the outer wrapper, Motion the inner card, so transforms don't conflict.
- **Failure safety:** all entrances use `gsap.from` (no permanent hidden state if setup fails); cleanup uses `gsap.context().revert()` / `gsap.matchMedia().revert()`, which also kills ScrollTriggers and restores inline styles.
- **Verification (headless Chrome, production build):** 1440 and 375 widths, no console errors. Nav links land at 80px, active highlight + progress bar update while scrolling, About pins and highlights, re-clicking About returns to pin start. Reduced-motion emulation: Lenis absent, no pin, tested `opacity: 1` / `transform: none`.
- **Build note:** single JS chunk was 525 kB (175.8 kB gzip) — Vite warns over 500 kB; the 3D part is now split in Phase 4, remaining bundle work is Phase 5.
- No 3D yet (Phase 4); Experience/Projects/Education/Contact animations are Phase 3B.

## Phase 3B notes (done)

- **Files:** `Experience.jsx`, `Projects.jsx`, `Education.jsx`, `Contact.jsx`, plus a `scrollToY()` helper exported from `useSmoothScroll.js` and a `.no-scrollbar` utility in `index.css`.
- **Experience:** accent timeline line drawn with scrubbed `scaleY` (transform origin top); card slides in from the right via `gsap.from`.
- **Projects:** desktop ≥1024 pins the section and translates the track from `0` to `-(scrollWidth - clientWidth)` with horizontal image parallax (x + 1.1 scale). Below 1024 it is a normal vertical stack with card rise and per-image y/scale parallax. The viewport keeps `overflow-x-auto` with a hidden scrollbar as a fallback if the pin setup ever fails.
- **Keyboard:** all 4 project links are real anchors. On the pinned desktop layout a `focusin` handler centres the focused card by scrolling to the matching pin progress through the Lenis-aware `scrollToY()` (custom `portfolio:scroll-to` event, native fallback). Verified with real Tab presses.
- **Education:** staggered flip/rise reveal (`rotationX` + y + opacity) across the timeline and side blocks.
- **Contact:** heading scale/y reveal plus staggered cards; Motion magnetic pull (max 6px) on the three link cards, mouse only; the Location card stays static.
- **Limits:** pin/parallax/magnetic are all disabled under reduced motion; with reduced motion the desktop Projects section also falls back to the vertical stack via `motion-safe:` classes. Projects never pins below 1024px; entrances use `gsap.from`; cleanup via `gsap.context()` / `gsap.matchMedia()` revert. Anchors to pinned sections still resolve to their untransformed document position.
- **Verification (headless Chrome, production build):** 1440 + 375, no console errors. Projects pins and translates, Tab reveals off-screen project links, nav anchors still land at 80px, Education/Experience/Contact animate in, magnetic offset resets, reduced-motion has no Lenis/pin/transforms, mobile projects stack with no horizontal overflow.
- Bundle 529 kB (176.7 kB gzip); Phase 5 still owns splitting/performance.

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
- **Old SEO gaps:** `og:url` points to `saiedalmasud.dev` (SPEC: the Vercel deployment URL); og/twitter images are relative paths (SPEC: absolute URLs); no canonical, no favicon file (inline SVG data URI), no robots/sitemap.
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

Review and commit the post-Phase 6 changes, then add the three Vercel secrets in GitHub. Pushing/merging to `main` triggers `.github/workflows/deploy.yml`; confirm the live-URL check and the post-deploy list in `DEPLOYMENT.md`. Nothing has been pushed, merged or deployed yet.
