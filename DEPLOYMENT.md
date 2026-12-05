# Deployment & CI/CD Checklist — saied-al-masud-portfolio.vercel.app

The redesign replaces the old static portfolio at the same Vercel URL:
**https://saied-al-masud-portfolio.vercel.app/**. The site is a single-page Vite
build with no client-side router, no environment variables and no server
functions, so no custom-domain or DNS work is required.

## 1. Build settings (Vercel project)

| Setting | Value |
|---|---|
| Framework preset | **Vite** |
| Root directory | `./` (repository root) |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Development command | `npm run dev` |
| Node.js version | **22.x** (Vite 8 requires `^20.19.0` or `>=22.12.0`) |
| Environment variables | none |
| Include files outside root | not needed |

`package-lock.json` is committed, so `npm ci` is reproducible. `dist/` must stay
untracked; Vercel builds it on every deployment.

Local pre-flight:

```bash
npm ci
npm run lint
npm test
npm run build
npm run preview   # http://localhost:4173
```

## 2. CI/CD (GitHub Actions)

`.github/workflows/deploy.yml` runs on every push to `main` (and can be started
manually with `workflow_dispatch`):

1. Checkout, Node 22 with npm cache.
2. `npm ci`
3. `npm run lint`
4. `npm test` (Vitest smoke tests)
5. `vercel pull --environment=production`
6. `vercel build --prod`
7. `vercel deploy --prebuilt --prod`
8. `curl` check of the live URL (up to 12 attempts, 10 s apart), including the
   page title.

Required repository secrets:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

The values are never stored in the repository. The workflow reads them through
`${{ secrets.* }}`, and `.vercel/` (the CLI's local project link) is in
`.gitignore`. A `concurrency` group prevents two production deployments from
overlapping.

`vercel.json` sets:

```json
{
  "git": { "deploymentEnabled": false }
}
```

This disables Vercel's automatic Git deployments, so a push does not create a
second deployment alongside the GitHub Action. Only the Action deploys, and the
CLI's prebuilt deploy path is the single source of truth.

## 3. Replacing the old static site at the same URL

The old site and the redesign share `saied-al-masud-portfolio.vercel.app`, so the
new build must be deployed into the **existing** Vercel project rather than a new
one. The project IDs supplied through the secrets must belong to that project.

1. Keep the current production deployment in place until the first Action run
   passes.
2. Merge/push to `main` (or run the workflow manually) and watch the job through
   the live-URL check.
3. If the workflow fails before deploying, production is untouched. If it fails
   after deploying, use Vercel's deployment history to promote the previous
   production deployment.
4. Once the new deployment is verified, the old static deployment can be left in
   the project history as the rollback target; no DNS change is involved.
5. If a custom domain is added later, add it in Vercel → Settings → Domains, then
   update the canonical/OG/Twitter URLs, `sitemap.xml`, `robots.txt`, the social
   preview image and the tests that assert the deployment URL.

## 4. Manual deployment fallback

If GitHub Actions is unavailable, the same prebuilt flow can be run locally with
the Vercel CLI:

```bash
npx vercel@latest pull --yes --environment=production
npx vercel@latest build --prod
npx vercel@latest deploy --prebuilt --prod
```

Authenticate with `vercel login` or export `VERCEL_TOKEN`, `VERCEL_ORG_ID` and
`VERCEL_PROJECT_ID` in the shell. Never commit `.vercel/` or the token values.

## 5. Post-deploy verification

- [ ] `https://saied-al-masud-portfolio.vercel.app/` returns 200 and renders the
      current build.
- [ ] `/robots.txt` → 200, includes the sitemap line.
- [ ] `/sitemap.xml` → 200, valid XML, contains the production URL.
- [ ] `/og-image.png` → 200, 1200×630 PNG, `image/png`.
- [ ] `/favicon.svg` → 200, `image/svg+xml`.
- [ ] `/SAIED%20AL%20MASUD%20CV.pdf` → 200, `application/pdf`, downloads and opens.
- [ ] View source: title, description, canonical, OG and Twitter tags are present
      and absolute on the production URL.
- [ ] Facebook Sharing Debugger, LinkedIn Post Inspector and X Card validator show
      the new title, description and 1200×630 image (re-scrape after the domain
      change).
- [ ] Google Search Console: verify the URL and submit `sitemap.xml`.
- [ ] Every nav/anchor, project GitHub/live link, social link, email `mailto:` and
      the CV download works on the production URL.
- [ ] Lighthouse (mobile + desktop) still meets SPEC §5 on the production URL.
- [ ] Rollback tested: the previous Vercel deployment can be promoted from the
      dashboard.

## 6. Caching and headers (optional)

- Vercel serves hashed `/assets/*` files as immutable; no config needed.
- If the CV is replaced, use a versioned filename or a short cache so recruiters do
  not receive a stale copy.
- `robots.txt`, `sitemap.xml` and `og-image.png` are small; default caching is fine.
- No SPA rewrites are required because there are no client-side routes.
