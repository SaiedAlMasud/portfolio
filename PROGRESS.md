# Progress Log — Portfolio Redesign

Source of truth: `SPEC.md`. Rules: `AGENTS.md`. Keep this file under 200 lines.

## Phase checklist (SPEC §8)

- [x] **Phase 0** — Review old site + `AGENTS.md`, create `PROGRESS.md` (documentation only) ← **in progress**
- [ ] **Phase 1** — Configure existing Vite + React project: Tailwind (Vite plugin), folder structure (`src/components|sections|data|hooks`), data files, theme toggle
- [ ] **Phase 2** — Navbar + all sections as static, responsive layouts
- [ ] **Phase 3** — Smooth scroll (Lenis) + section animations, one or two sections at a time (GSAP/ScrollTrigger + Motion)
- [ ] **Phase 4** — 3D hero scene (R3F + drei) with fallback, lazy-loaded
- [ ] **Phase 5** — Responsive, accessibility, reduced-motion, performance pass (Lighthouse 85+ perf / 90+ a11y+SEO mobile)
- [ ] **Phase 6** — SEO, production build, Vercel + domain checklist (`saiedalmasud.me`)

**Current status:** Phase 0 complete, awaiting approval. No app code written yet.

## Decisions so far

- Stack per SPEC §2: Vite + React 19 **JavaScript**, Tailwind (Vite plugin), GSAP + ScrollTrigger, Motion, Lenis, React Three Fiber + drei, lucide-react. No backend, no router, **no contact form**.
- Old site is reference for **content and assets only** — not design or code structure.
- Where SPEC and the old site disagree, SPEC wins (AGENTS.md).
- **Accent color not chosen yet** — SPEC §4 requires proposing one before use. Candidate from the old site: cyan `#00D4FF` (used with indigo `#4F46E5` gradient). Needs user approval.
- Assets to copy into `public/` (all present in `Old porfolio/`): `assets/images/profile.png`, `assets/images/recipehub.png`, `assets/images/drivefleet.png`, `assets/images/DPA.png`, `assets/SAIED AL MASUD CV.pdf`.

## Useful findings from the old site

- Files: `Old porfolio/index.html` (880 lines), `css/style.css` (1846 lines), `js/script.js` (639 lines), `assets/` as listed above. Nothing else (no `robots.txt`, no `sitemap.xml`).
- **Sections in old site:** hero, about, skills, projects (+ modal), education, contact (+ form), footer. **No Experience section** — that is new in SPEC.
- **Nav links (old):** About, Skills, Projects, Education, Contact + Resume download. SPEC adds Experience and a theme toggle.
- **Old tech:** vanilla JS, AOS, GSAP 3.12.5 CDN, Typed.js, Vanilla Tilt, EmailJS, canvas particles, custom cursor. New build keeps GSAP/ScrollTrigger but replaces AOS/Typed/Tilt/EmailJS with Motion + R3F.
- **Old theme:** dark-only, slate `#0F172A`, accent cyan `#00D4FF` + indigo gradient, fonts Inter + Space Grotesk (Google Fonts). SPEC wants soft-black `#121214` dark, off-white light, one accent, no flash of wrong theme.
- **Old CSS has no `prefers-reduced-motion` support** — SPEC §5 requires it; must be added from scratch.
- **Old SEO gaps:** `og:url` points to `saiedalmasud.dev` (SPEC: `saiedalmasud.me`); og/twitter images are relative paths (SPEC: absolute URLs); no canonical, no favicon file (inline SVG data URI), no robots/sitemap.
- **Projects in old HTML:** RecipeHub, DriveFleet, Doctor Appointment System (live); QurbaniHat and Game Mart are commented out. Modal data in `js/script.js` also holds DriveFleet links (`DriveFleet-Client` repo + `saied-al-masud-drivefleet.vercel.app` live) — SPEC says hide DriveFleet's links, so **do not use them**.
- Old `js/script.js` contains EmailJS service/template/public keys. SPEC has no contact form — **do not copy these credentials**.
- Old hero/about copy says "CSE undergraduate", "Available for Internship" — outdated vs SPEC (now Trainee Software Engineer at Pridesys IT Ltd, Oct–Dec 2026).
- Old About stats counters ("3 Years Coding", "12 Projects Built", "15+ Technologies") are unverifiable numbers — **do not carry over** (Content Integrity rule).

## Known issues / conflicts (need your call)

1. **Branch:** AGENTS.md says work on `redesign`; only `main` exists and we are on `main`. Nothing committed yet for this redesign.
2. **Uncommitted state:** working tree is dirty — `Old porfolio/` is **untracked** (risk of loss), Vite scaffold (`src/`, `package.json`, `vite.config.js`, …) untracked, and the old root site (`index.html`, `css/`, `js/`, `assets/`) shows as deleted/modified. AGENTS.md requires the existing state committed before the first code change.
3. **`AGENTS.md` review (suggestions only, file untouched):**
   - Add a line to *Git & Asset Safety*: commit `Old porfolio/` first — it is untracked and must never be lost.
   - Add a line to *Content Integrity*: never carry over secrets (the old EmailJS keys) or unverifiable stats/numbers from the old site.
   - Consider noting that `PROGRESS.md` should be updated after each phase *including* decisions and blockers, not only "completed work".
   - Everything else reads fine; no overwriting done.
4. **SPEC file ends with an empty `##` heading** (line 139) — probably a leftover; harmless.
5. **Old `og:url` domain** (`saiedalmasud.dev`) vs final domain (`saiedalmasud.me`) — SPEC wins, flagged so the old domain isn't reused by accident.

## Next step

Wait for approval of Phase 0, then start Phase 1 (project config + Tailwind + folder structure + theme toggle) on a `redesign` branch after committing the current state.
