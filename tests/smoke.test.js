import { describe, expect, it } from 'vitest'
import { Buffer } from 'node:buffer'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  about,
  contact,
  education,
  hero,
  navLinks,
  projects,
  resume,
  site,
} from '../src/data/site.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (file) => readFileSync(join(root, file), 'utf8')
const DEPLOY_URL = 'https://saied-al-masud-portfolio.vercel.app'

describe('site content smoke tests', () => {
  it('exports the single-page sections and data', () => {
    expect(site.name).toBe('Saied Al Masud')
    expect(navLinks.map((link) => link.href)).toEqual([
      '#about',
      '#skills',
      '#experience',
      '#projects',
      '#education',
      '#contact',
    ])
    expect(projects).toHaveLength(3)
    expect(education).toHaveLength(3)
    expect(resume.href).toBe('/SAIED AL MASUD CV.pdf')
  })

  it('uses the Vercel deployment URL as the canonical site URL', () => {
    expect(site.url).toBe(DEPLOY_URL)
  })

  it('shows the BSc as completed in 2026', () => {
    expect(education[0].period).toBe('2022 to 2026')
  })

  it('does not claim the owner is still a student', () => {
    const copy = JSON.stringify({ about, hero, education })
    expect(copy).not.toMatch(/to present|undergraduate|currently (a |an )?student/i)
  })

  it('keeps external project and contact links absolute', () => {
    for (const project of projects) {
      for (const link of [project.github, project.live].filter(Boolean)) {
        expect(link).toMatch(/^https:\/\//)
      }
    }
    for (const entry of contact) {
      if (entry.href && !entry.href.startsWith('mailto:')) {
        expect(entry.href).toMatch(/^https:\/\//)
      }
    }
  })
})

describe('SEO and asset smoke tests', () => {
  it('index.html carries the title, canonical and social tags', () => {
    const html = read('index.html')
    expect(html).toContain('<title>Saied Al Masud | Full-Stack Developer</title>')
    expect(html).toContain(`<link rel="canonical" href="${DEPLOY_URL}/" />`)
    expect(html).toContain(`<meta property="og:url" content="${DEPLOY_URL}/" />`)
    expect(html).toContain(`<meta property="og:image" content="${DEPLOY_URL}/og-image.png" />`)
    expect(html).toContain(
      `<meta name="twitter:image" content="${DEPLOY_URL}/og-image.png" />`,
    )
    expect(html).toContain('content="summary_large_image"')
  })

  it('does not mention the retired custom domain in shipped metadata', () => {
    for (const file of [
      'index.html',
      'public/sitemap.xml',
      'public/robots.txt',
      'SPEC.md',
      'DEPLOYMENT.md',
    ]) {
      expect(read(file)).not.toContain('saiedalmasud.me')
    }
  })

  it('sitemap and robots point at the deployment URL', () => {
    const sitemap = read('public/sitemap.xml')
    const robots = read('public/robots.txt')
    expect(sitemap).toContain(`<loc>${DEPLOY_URL}/</loc>`)
    expect(robots).toContain(`Sitemap: ${DEPLOY_URL}/sitemap.xml`)
  })

  it('ships a 1200x630 social preview image', () => {
    const png = readFileSync(join(root, 'public/og-image.png'))
    expect(png.subarray(0, 8)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
    expect(png.readUInt32BE(16)).toBe(1200)
    expect(png.readUInt32BE(20)).toBe(630)
    expect(statSync(join(root, 'public/og-image.png')).size).toBeGreaterThan(10_000)
  })

  it('ships the CV as a PDF', () => {
    const cv = readFileSync(join(root, 'public/SAIED AL MASUD CV.pdf'))
    expect(cv.subarray(0, 5).toString()).toBe('%PDF-')
    expect(cv.length).toBeGreaterThan(10_000)
  })
})

describe('CI/CD smoke tests', () => {
  it('ignores local Vercel state', () => {
    expect(read('.gitignore')).toMatch(/^\.vercel$/m)
  })

  it('disables automatic Git deployments', () => {
    const config = JSON.parse(read('vercel.json'))
    expect(config.git.deploymentEnabled).toBe(false)
  })

  it('runs lint, tests and a prebuilt Vercel deploy on main', () => {
    const workflow = read('.github/workflows/deploy.yml')
    expect(workflow).toMatch(/branches:\s*\[main\]/)
    expect(workflow).toContain('node-version: 22')
    expect(workflow).toContain('npm ci')
    expect(workflow).toContain('npm run lint')
    expect(workflow).toContain('npm test')
    expect(workflow).toContain('vercel@latest pull')
    expect(workflow).toContain('vercel@latest build --prod')
    expect(workflow).toContain('vercel@latest deploy --prebuilt --prod')
    expect(workflow).toContain('curl')
    expect(workflow).toContain(`LIVE_URL: ${DEPLOY_URL}`)
  })

  it('reads Vercel credentials from secrets only', () => {
    const workflow = read('.github/workflows/deploy.yml')
    for (const secret of ['VERCEL_TOKEN', 'VERCEL_ORG_ID', 'VERCEL_PROJECT_ID']) {
      expect(workflow).toContain(`secrets.${secret}`)
    }
    expect(workflow).not.toMatch(/VERCEL_(TOKEN|ORG_ID|PROJECT_ID)\s*[:=]\s*["']?[A-Za-z0-9_-]{16,}/)
  })
})
