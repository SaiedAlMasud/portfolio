import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useSpring } from 'motion/react'
import Section from '../components/ui/Section'
import { skills } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

// Cards get a light pointer tilt with Motion (transform only). GSAP animates
// the outer wrapper, so the two libraries never fight over the same transform.
function SkillCard({ group }) {
  const reducedMotion = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 220, damping: 24 })
  const rotateY = useSpring(0, { stiffness: 220, damping: 24 })

  const handlePointerMove = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    rotateX.set(y * -8)
    rotateY.set(x * 8)
  }

  const resetTilt = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="h-full rounded-2xl border border-border bg-bg-soft p-6"
    >
      <h3 className="font-display text-lg font-semibold">{group.category}</h3>
      <ul className="mt-4 flex flex-wrap gap-2" role="list">
        {group.items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-border px-3 py-1 text-sm text-text-muted"
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

// No percentage bars (SPEC §6).
export default function Skills() {
  const root = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    const ctx = gsap.context(() => {
      // Cards fly in from different depths (SPEC §5 Skills). gsap.from() is
      // used so the cards are fully visible if this animation never runs.
      gsap.from('[data-skill-card]', {
        opacity: 0,
        y: 44,
        z: (index) => -60 - (index % 3) * 30,
        scale: 0.94,
        transformPerspective: 900,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: root.current,
          start: 'top 82%',
          once: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <Section id="skills" ref={root}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div key={group.category} data-skill-card className="h-full">
            <SkillCard group={group} />
          </div>
        ))}
      </div>
    </Section>
  )
}
