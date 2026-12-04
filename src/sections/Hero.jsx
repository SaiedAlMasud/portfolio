import { Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons'
import { hero, socials } from '../data/site'
import LinkButton from '../components/ui/LinkButton'

// Brand icons are inline SVG (SPEC §2); other icons come from lucide-react.
const brandIcons = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Email: Mail }

export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction" className="scroll-mt-24 px-6 pb-20 pt-24 md:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            {hero.name}
          </h1>
          <p className="mt-3 font-display text-xl text-accent md:text-2xl">{hero.title}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted">{hero.line}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            {hero.buttons.map((button, index) => (
              <LinkButton
                key={button.label}
                href={button.href}
                variant={index === 0 ? 'primary' : 'ghost'}
              >
                {button.label}
              </LinkButton>
            ))}
          </div>

          <ul className="mt-8 flex items-center gap-4" role="list">
            {socials.map((social) => {
              const Icon = brandIcons[social.label]
              const external = social.href.startsWith('http')
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...(external ? { target: '_blank', rel: 'noopener' } : {})}
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {Icon ? <Icon size={20} aria-hidden="true" /> : null}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-md">
          <img
            src="/profile.png"
            alt={hero.name}
            width={640}
            height={640}
            className="w-full rounded-3xl border border-border object-cover"
          />
        </div>
      </div>
    </section>
  )
}
