import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import Section from '../components/ui/Section'
import { projects } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToY } from '../hooks/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

// Missing links render no button (SPEC §6).
export default function Projects() {
  const root = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    const mm = gsap.matchMedia(root)

    // Desktop: pin the section and move the track horizontally.
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const viewport = root.current.querySelector('[data-projects-viewport]')
      const track = root.current.querySelector('[data-projects-track]')
      if (!viewport || !track) return undefined

      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: true,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl.to(track, { x: () => -distance(), ease: 'none' }, 0).fromTo(
        '[data-project-image]',
        { xPercent: -5, scale: 1.1 },
        { xPercent: 5, scale: 1.1, ease: 'none' },
        0,
      )

      // Keyboard/screen-reader focus can land on a card that is outside the
      // clipped viewport. Move the page to the pin progress that reveals it,
      // so every project link can be seen when focused.
      let focusFrame = 0
      const onFocusIn = (event) => {
        const card =
          event.target instanceof Element ? event.target.closest('[data-project-card]') : null
        if (!card) return

        // Focusing an off-screen link makes the browser scroll the fallback
        // overflow-x container, which fights the pinned track transform. Wait
        // for that scroll, reset it, then align the pin.
        cancelAnimationFrame(focusFrame)
        focusFrame = requestAnimationFrame(() => {
          const total = distance()
          if (total <= 0) return

          const scrollTrigger = tl.scrollTrigger
          if (!scrollTrigger) return

          viewport.scrollLeft = 0

          const viewportRect = viewport.getBoundingClientRect()
          const cardRect = card.getBoundingClientRect()
          const offscreen = cardRect.left < viewportRect.left || cardRect.right > viewportRect.right
          if (!offscreen) return

          const trackRect = track.getBoundingClientRect()
          const cardCenter = cardRect.left - trackRect.left + cardRect.width / 2
          const targetX = Math.min(Math.max(cardCenter - viewport.clientWidth / 2, 0), total)
          const targetScroll =
            scrollTrigger.start + (targetX / total) * (scrollTrigger.end - scrollTrigger.start)
          scrollToY(targetScroll)
        })
      }

      viewport.addEventListener('focusin', onFocusIn)
      return () => {
        viewport.removeEventListener('focusin', onFocusIn)
        cancelAnimationFrame(focusFrame)
      }
    })

    // Mobile/tablet: normal vertical stack with a light rise + image parallax.
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-project-card]', {
        opacity: 0,
        y: 32,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: root.current,
          start: 'top 80%',
          once: true,
        },
      })

      gsap.utils.toArray('[data-project-image]', root.current).forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -4, scale: 1.08 },
          {
            yPercent: 4,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: image,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    })

    // Reverts both branches, including the pin and the focus listener.
    return () => mm.revert()
  }, [reducedMotion])

  return (
    <Section id="projects" ref={root}>
      <div data-projects-viewport className="no-scrollbar motion-safe:lg:overflow-x-auto">
        <div
          data-projects-track
          className="flex w-full flex-col gap-6 motion-safe:lg:w-max motion-safe:lg:flex-row motion-safe:lg:gap-8"
        >
          {projects.map((project) => (
            <article
              key={project.name}
              data-project-card
              className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-soft motion-safe:lg:w-[min(68vw,680px)] motion-safe:lg:shrink-0 motion-safe:lg:flex-row"
            >
              <img
                data-project-image
                src={project.image}
                srcSet={`${project.imageSmall} 640w, ${project.image} 1280w`}
                sizes="(min-width: 1024px) 340px, 100vw"
                alt={project.name}
                loading="lazy"
                decoding="async"
                width={1280}
                height={720}
                className="aspect-video w-full object-cover motion-safe:lg:aspect-auto motion-safe:lg:w-1/2 motion-safe:lg:self-stretch"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm text-accent">{project.type}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{project.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2" role="list">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border px-2.5 py-0.5 text-xs text-text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {(project.github || project.live) && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm text-text transition-colors hover:border-accent hover:text-accent"
                      >
                        GitHub
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-contrast transition-opacity hover:opacity-90"
                      >
                        Live Demo
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
