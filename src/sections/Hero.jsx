import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons'
import { hero, socials } from '../data/site'
import LinkButton from '../components/ui/LinkButton'
import HeroBackdrop from '../components/three/HeroBackdrop'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

// Brand icons are inline SVG (SPEC §2); other icons come from lucide-react.
const brandIcons = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Email: Mail }

export default function Hero() {
  const root = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    const ctx = gsap.context(() => {
      // Staggered name/title reveal on load (SPEC §5 Hero).
      const intro = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } })
      intro
        .from('[data-hero-reveal]', { y: 28, opacity: 0, stagger: 0.1 })
        .from(
          '[data-hero-photo]',
          { opacity: 0, scale: 0.96, duration: 1, ease: 'power2.out' },
          '-=0.55',
        )

      // Layered parallax: text drifts slower than the photo.
      const scrollTrigger = {
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
      gsap.to('[data-hero-parallax]', { yPercent: 5, ease: 'none', scrollTrigger })
      gsap.to('[data-hero-photo]', { yPercent: 10, ease: 'none', scrollTrigger })
    }, root)

    // gsap.context().revert() kills the timeline/ScrollTrigger and restores
    // inline styles, so the content is never left hidden after unmount.
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="hero"
      ref={root}
      aria-label="Introduction"
      className="relative isolate scroll-mt-24 overflow-hidden px-6 pb-20 pt-24 md:pt-32"
    >
      <HeroBackdrop />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div data-hero-parallax>
          <h1
            data-hero-reveal
            className="font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
          >
            {hero.name}
          </h1>
          <p
            data-hero-reveal
            className="mt-3 font-display text-xl text-accent md:text-2xl"
          >
            {hero.title}
          </p>
          <p data-hero-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted">
            {hero.line}
          </p>

          <div data-hero-reveal className="mt-8 flex flex-wrap gap-4">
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

          <ul data-hero-reveal className="mt-8 flex items-center gap-4" role="list">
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
            data-hero-photo
            src="/profile.webp"
            alt={hero.name}
            width={460}
            height={460}
            fetchPriority="high"
            decoding="async"
            className="w-full rounded-3xl border border-border object-cover"
          />
        </div>
      </div>
    </section>
  )
}
