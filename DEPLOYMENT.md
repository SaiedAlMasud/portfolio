# Deployment & Domain Checklist — saiedalmasud.me

Phase 6 deliverable. Nothing here has been executed: no push, merge or deploy was done.
The site is a single-page Vite build with no client-side router, no environment variables
and no server functions.

## 1. Build settings (Vercel)

| Setting | Value |
|---|---|
| Framework preset | **Vite** |
| Root directory | `./` (repository root) |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Development command | `npm run dev` |
| Node.js version | **22.x** (Vite 8 requires `^20.19.0` or `>=22.12.0`; 24.x is also fine if available) |
| Environment variables | none |
| Include files outside root | not needed |

`package-lock.json` is committed, so `npm ci` is reproducible. `dist/` must stay untracked;
Vercel builds it on every deployment.

Pre-flight locally:

```bash
npm ci
npm run lint
npm run build
npm run preview   # verify http://localhost:4173
```

## 2. Moving from the old static site

The old portfolio (`https://saied-al-masud-portfolio.vercel.app/`) is a static
HTML/CSS/JS project served from its repository root. Do not change that project's
output directory in place: its existing deployments would stop working.

1. Keep the old Vercel project and its domain assignment live as the rollback target.
2. Create a **new** Vercel project from this repository. Until the redesign branch is
   merged, set the production branch to `redesign`; after merge, switch it to `main`.
3. Use the build settings in section 1. Do **not** attach the custom domain yet.
4. Deploy, open the generated `*.vercel.app` preview, and complete section 4 against it.
5. Only after the preview passes: remove `saiedalmasud.me` from the old project, add it to
   the new project, and update DNS (section 3).
6. Keep the old project for at least one release. Optionally add a redirect from the old
   `*.vercel.app` host to `https://saiedalmasud.me/` so bookmarked links keep working.
7. Do not copy the old repository's `vercel.json` or static output settings; this project
   needs only the Vite preset and `dist`.

## 3. Domain and DNS

Add both names in the new Vercel project under **Settings → Domains**:

- `saiedalmasud.me` (apex, primary)
- `www.saiedalmasud.me` (redirect to apex)

At the registrar, replace any conflicting records with the values Vercel shows:

| Type | Name | Value |
|---|---|---|
| A | `@` | `76.76.21.21` (confirm in Vercel) |
| CNAME | `www` | `cname.vercel-dns.com` (confirm in Vercel) |

- Remove old `A`, `AAAA` or `CNAME` records that point elsewhere, or the domain will keep
  resolving to the old host.
- Vercel issues and renews the HTTPS certificate automatically; enable **Force HTTPS**.
- Choose one canonical host. Recommended: apex `https://saiedalmasud.me/`, with
  `www` permanently redirected (308) to it. The canonical tag and OG URLs already use
  the apex domain.
- Wait for propagation, then check both hosts and the HTTP → HTTPS redirect.

## 4. Post-deploy verification

- [ ] `https://saiedalmasud.me/` returns 200 and renders the current build.
- [ ] `http://` redirects to `https://`; `www` redirects to the apex.
- [ ] `/robots.txt` → 200, includes the sitemap line.
- [ ] `/sitemap.xml` → 200, valid XML, contains the production URL.
- [ ] `/og-image.png` → 200, 1200×630 PNG, `image/png`.
- [ ] `/favicon.svg` → 200, `image/svg+xml`.
- [ ] `/SAIED%20AL%20MASUD%20CV.pdf` → 200, `application/pdf`, downloads and opens.
- [ ] View source: title, description, canonical, OG and Twitter tags are present and
      absolute (`https://saiedalmasud.me/...`).
- [ ] Facebook Sharing Debugger, LinkedIn Post Inspector and X Card validator show the
      new title, description and 1200×630 image (re-scrape if an old cache appears).
- [ ] Google Search Console: add the domain property, verify, submit `sitemap.xml`.
- [ ] Every nav/anchor, project GitHub/live link, social link, email `mailto:` and the CV
      download works on the production domain.
- [ ] Lighthouse (mobile + desktop) still meets SPEC §5 on the production URL.
- [ ] Old `*.vercel.app` URL either redirects or is clearly marked as the archived site.
- [ ] Rollback tested: the previous Vercel deployment can be promoted, or the domain can
      be reattached to the old project.

## 5. Caching and headers (optional, after first deploy)

- Vercel already serves hashed `/assets/*` files as immutable; no config needed.
- If the CV is replaced, give it a short cache or a versioned filename so recruiters do
  not receive a stale copy.
- `robots.txt`, `sitemap.xml` and `og-image.png` are small; default caching is fine.
- No SPA rewrites are required because there are no client-side routes. Add a rewrite only
  if routing is introduced later.
