import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, MapPin } from 'lucide-react'
import { motion, useSpring } from 'motion/react'
import Section from '../components/ui/Section'
import { contact } from '../data/site'
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

// Links only — no contact form (SPEC §2).
const icons = { Email: Mail, GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Location: MapPin }

function ContactItem({ entry }) {
  const reducedMotion = useReducedMotion()
  const x = useSpring(0, { stiffness: 220, damping: 20 })
  const y = useSpring(0, { stiffness: 220, damping: 20 })

  // Magnetic pull on mouse devices only (SPEC §5 Contact); transform only.
  const handlePointerMove = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    x.set(offsetX * 6)
    y.set(offsetY * 6)
  }

  const resetMagnet = () => {
    x.set(0)
    y.set(0)
  }

  const Icon = icons[entry.label] ?? MapPin
  const body = (
    <>
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-accent">
        <Icon size={20} aria-hidden="true" />
      </span>
      <span>
        <span className="block text-sm text-text-muted">{entry.label}</span>
        <span className="block font-medium break-words">{entry.value}</span>
      </span>
    </>
  )

  if (!entry.href) {
    return (
      <motion.div
        style={{ x, y }}
        className="flex h-full items-center gap-4 rounded-2xl border border-border bg-bg-soft p-6"
      >
        {body}
      </motion.div>
    )
  }

  return (
    <motion.a
      href={entry.href}
      {...(entry.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetMagnet}
      style={{ x, y }}
      className="flex h-full items-center gap-4 rounded-2xl border border-border bg-bg-soft p-6 transition-colors hover:border-accent"
    >
      {body}
    </motion.a>
  )
}

export default function Contact() {
  const root = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    const ctx = gsap.context(() => {
      // Large heading reveal followed by a staggered card entrance.
      gsap.from('h2', {
        opacity: 0,
        y: 40,
        scale: 0.94,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from('[data-contact-item]', {
        opacity: 0,
        y: 28,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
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
    <Section id="contact" ref={root}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {contact.map((entry) => (
          <div key={entry.label} data-contact-item className="h-full">
            <ContactItem entry={entry} />
          </div>
        ))}
      </div>
    </Section>
  )
}
