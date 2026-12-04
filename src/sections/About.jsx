import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Section from '../components/ui/Section'
import { about } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

// Split the approved copy into words for the step-by-step highlight. No text
// is added or changed; the sentence stays intact for screen readers and SEO.
const words = about.text.split(/\s+/).filter(Boolean)

export default function About() {
  const root = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    const mm = gsap.matchMedia(root)

    // Desktop: pinned scroll story (SPEC §5 About).
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=120%',
          scrub: true,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl.fromTo(
        '[data-about-word]',
        { opacity: 0.3 },
        { opacity: 1, stagger: 0.18, duration: 0.4, ease: 'none' },
      ).fromTo(
        '[data-about-photo]',
        { yPercent: -5, scale: 1.02 },
        { yPercent: 5, scale: 1.06, ease: 'none' },
        0,
      )
    })

    // Mobile/tablet: no pin, just a light rise reveal so scrolling stays
    // predictable on small screens.
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-about-photo]', {
        y: 32,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 82%',
          once: true,
        },
      })
      gsap.from('[data-about-text]', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 82%',
          once: true,
        },
      })
    })

    // Reverts both media-query branches, their tweens and pinned ScrollTriggers.
    return () => mm.revert()
  }, [reducedMotion])

  return (
    <Section id="about" ref={root}>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <img
          data-about-photo
          src="/profile.png"
          alt="Saied Al Masud"
          width={640}
          height={640}
          loading="lazy"
          className="w-full max-w-xs rounded-3xl border border-border object-cover sm:max-w-sm md:max-w-none"
        />
        <p data-about-text className="text-lg leading-relaxed text-text-muted">
          {words.map((word, index) => (
            <span key={`${word}-${index}`} data-about-word className="inline">
              {word}
              {index < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </Section>
  )
}
