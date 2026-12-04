import { ArrowUp, Mail } from 'lucide-react'
import { site, socials } from '../../data/site'
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons'

const socialIcons = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Email: Mail }

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold">{site.name}</p>
          <p className="text-sm text-text-muted">{site.location}</p>
        </div>

        <ul className="flex items-center gap-4" role="list">
          {socials.map((social) => {
            const Icon = socialIcons[social.label]
            const external = social.href.startsWith('http')
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  {...(external ? { target: '_blank', rel: 'noopener' } : {})}
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {Icon ? <Icon size={18} aria-hidden="true" /> : null}
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href="#hero"
          className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-accent"
        >
          <ArrowUp size={15} aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  )
}
