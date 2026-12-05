import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Section from '../components/ui/Section'
import { experience } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const root = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    const ctx = gsap.context(() => {
      // The accent line draws itself down the timeline as the section scrolls.
      gsap.fromTo(
        '[data-experience-line]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-experience-list]',
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: true,
          },
        },
      )

      // Cards slide in; from() keeps them visible if the animation never runs.
      gsap.from('[data-experience-card]', {
        opacity: 0,
        x: 40,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: root.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <Section id="experience" ref={root} className="overflow-x-clip">
      <div className="relative">
        <span
          data-experience-line
          className="absolute left-3 top-0 h-full w-px origin-top bg-accent"
          aria-hidden="true"
        />
        <ol data-experience-list className="ml-3 border-l border-border">
          {experience.map((job) => (
            <li key={job.company} className="relative pb-8 pl-8 last:pb-0">
              <span
                className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <div
                data-experience-card
                className="rounded-2xl border border-border bg-bg-soft p-6"
              >
                <p className="text-sm text-accent">{job.period}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{job.role}</h3>
                <p className="font-medium">{job.company}</p>
                <p className="mt-3 text-text-muted">{job.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
