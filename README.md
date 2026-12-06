# Saied Al Masud — Portfolio

My personal portfolio: a single-page site presenting me as a Full-Stack Developer (React + Spring Boot), built with React and Vite.

[![Live site](https://img.shields.io/badge/live-saied--al--masud--portfolio.vercel.app-00D4FF)](https://saied-al-masud-portfolio.vercel.app)
![React](https://img.shields.io/badge/React-19-087EA4)
![Vite](https://img.shields.io/badge/Vite-8-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4)

## Live site

**https://saied-al-masud-portfolio.vercel.app**

Hosted on Vercel. The site is a single-page build with no router, no backend, no contact form and no environment variables.

## Features

- **Dark/light theme without a flash** — the theme is read from `localStorage` by a small inline script in `index.html` before first paint; dark is the default.
- **Smooth scrolling** — Lenis scrolls the real window, with a custom anchor handler that respects the sticky navbar offset and pushes the hash.
- **Scroll-driven animations** — GSAP + ScrollTrigger for section reveals, pinning, parallax and the Experience timeline; Motion for hover and magnetic interactions.
- **Lazy-loaded 3D hero** — a React Three Fiber scene (particle shell around a wireframe icosahedron) loads after idle and only on capable devices; a static SVG fallback shows immediately and on reduced motion, small screens, low memory, slow connections, missing WebGL or load errors.
- **Reduced-motion support** — `prefers-reduced-motion` disables Lenis, pinning, parallax, the 3D scene and non-essential transitions.
- **Responsive layout** — single column on mobile, grids and a pinned horizontal Projects track on desktop; the navbar collapses to a menu below 1024px.
- **Accessibility** — skip link, keyboard-operable menu and theme toggle, visible focus styles, semantic headings, alt text and WCAG AA contrast in both themes.
- **SEO and social preview** — title, meta description, canonical, Open Graph and Twitter tags with absolute URLs, a 1200×630 preview image, `robots.txt`, `sitemap.xml`, a branded favicon and `lang="en"`.

## Tech stack

Versions are the semver ranges declared in `package.json`.

| Technology | Version | Role |
|---|---|---|
| [React](https://react.dev) | ^19.3.1 | UI library (JavaScript, no TypeScript) |
| [Vite](https://vite.dev) | ^8.4.0 | Dev server, build tool, code splitting |
| [Tailwind CSS](https://tailwindcss.com) | ^4.3.5 | Styling via `@tailwindcss/vite` |
| [GSAP](https://gsap.com) | ^3.15.1 | ScrollTrigger-driven section animations |
| [Motion](https://motion.dev) | ^14.14.0 | Component and hover transitions |
| [Lenis](https://github.com/darkroomengineering/lenis) | ^1.3.30 | Smooth scrolling |
| [React Three Fiber](https://r3f.docs.pmnd.rs) | ^9.8.2 | 3D hero scene |
| [drei](https://drei.docs.pmnd.rs) | ^10.7.9 | Three.js helpers (`Points`, `PointMaterial`) |
| [Vitest](https://vitest.dev) | ^5.1.2 | Smoke tests in `tests/` |
| [ESLint](https://eslint.org) | ^10.15.0 | Linting (`eslint.config.js`) |

Supporting libraries: `three` ^0.187.0, `lucide-react` ^1.87.0 for icons, and self-hosted `@fontsource/inter` / `@fontsource/space-grotesk` (no font CDN).

## Performance

Lighthouse scores measured on the local production build (`npm run build` served with `npm run preview`) on **5 December 2026**:

| Device | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile | 96–99 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

Mobile LCP was 1.0–1.1 s, TBT 120–210 ms and CLS 0; desktop LCP 0.3 s, TBT 50 ms. Scores vary slightly between runs and are not a guarantee of production results.

How the budget is kept: the three.js bundle is a separate lazy chunk, vendor libraries are split into cacheable chunks in `vite.config.js`, and project screenshots are served as 640/1280 WebP with explicit dimensions, `srcset`/`sizes` and lazy loading.

## Getting started

Prerequisites: **Node.js 22** (Vite 8 requires `^20.19.0` or `>=22.12.0`) and npm. `package-lock.json` is committed, so use `npm ci`.

```bash
npm ci          # install exact dependency versions
npm run dev     # start the dev server (Vite prints the URL)
npm run build   # production build into dist/
npm run preview # serve the production build (http://localhost:4173)
npm run lint    # ESLint over the project
npm test        # Vitest smoke tests (14 tests)
```

## Project structure

```
src/
  main.jsx               React entry point
  App.jsx                page shell: skip link, navbar, sections, footer
  index.css              Tailwind import, theme tokens, global/reduced-motion styles
  components/
    layout/              Navbar (menu, theme toggle, progress bar) and Footer
    ui/                  Section wrapper, LinkButton, SocialIcons, ThemeToggle
    three/               HeroScene (lazy), HeroBackdrop, HeroFallback
  sections/              Hero, About, Skills, Experience, Projects, Education, Contact
  data/site.js           every piece of text and every link on the site
  hooks/                 theme, smooth scroll, reduced motion, hero capability checks
public/                  images (WebP + PNG originals), CV PDF, favicon, OG image, robots, sitemap
tests/                   Vitest smoke tests (content, SEO files, CI/CD config)
.github/workflows/       deploy.yml: lint → test → deploy to Vercel
```

`Old porfolio/` holds my previous site and is kept as a content/asset reference only; it is not part of the build.

## Content and customization

All copy, links and project data live in **`src/data/site.js`** — no text is hardcoded in JSX. That includes the name, title, hero copy, nav links, About text, skills, experience, projects (with GitHub/live links and image paths), education, contact links and the resume URL.

To update media and documents in `public/`:

- **CV** — replace `public/SAIED AL MASUD CV.pdf` and keep the filename in `resume.href` (in `src/data/site.js`) in sync. The PDF is linked from the navbar and is verified by the smoke tests.
- **Profile photo** — `profile.webp` is used in the hero and About; regenerate it from `profile.png` at the same path to avoid editing components.
- **Project screenshots** — each project uses a `-640.webp`/`-1280.webp` pair set in `imageSmall` and `image`; keep the aspect ratio because the layout passes explicit `width`/`height`.
- **Social preview** — `og-image.png` (1200×630) is referenced with absolute URLs in `index.html`.
- **SEO files** — update `sitemap.xml` and `robots.txt` if the domain ever changes.

## CI/CD

`.github/workflows/deploy.yml` runs on every push to `main` and on manual `workflow_dispatch`. A `concurrency` group prevents overlapping production deploys, and `vercel.json` disables Vercel's own Git deployments so only the Action deploys.

1. **lint** — checkout, Node 22 with npm cache, `npm ci`, `npm run lint`.
2. **test** — runs after `lint` (`needs: lint`): `npm ci`, `npm test`.
3. **deploy** — runs after `test` (`needs: test`): `vercel pull`, `vercel build --prod`, `vercel deploy --prebuilt --prod`, then a check that the live URL returns 200 with the expected title.

Three repository secrets are required (names only, values are never stored in the repo): `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.

Build settings, the manual deployment fallback, the post-deploy checklist and rollback steps are documented in [DEPLOYMENT.md](DEPLOYMENT.md).

## Accessibility and performance notes

- A skip link (`data-skip-link`) jumps to `<main id="main-content" tabIndex={-1}>`, bypassing the navbar.
- The mobile menu sets `aria-expanded`/`aria-controls`, focuses its first link on open, and returns focus to the toggle on Escape; pinned project links are scrolled into view when focused.
- Theme and menu controls are real buttons, all project/social links are anchors, and focus-visible outlines use the accent color.
- With `prefers-reduced-motion: reduce`, the site drops smooth scrolling, pins, parallax, the magnetic hover effects and the 3D chunk; content renders at full opacity instead of animating in.
- Images are WebP where possible with explicit dimensions (no layout shift), lazy loading below the fold, and a preloaded, high-priority hero image.
- The 3D chunk is not requested at all on fallback paths, so slow or low-power devices never pay for it.

## Contact

- Email: [saiedalmasud@gmail.com](mailto:saiedalmasud@gmail.com)
- GitHub: [github.com/SaiedAlMasud](https://github.com/SaiedAlMasud)
- LinkedIn: [linkedin.com/in/saied-al-masud-ankon](https://www.linkedin.com/in/saied-al-masud-ankon/)

## License

All rights reserved.

<!-- TODO: No LICENSE file exists in the repository. Add one (or a license section) once the license is chosen. -->
