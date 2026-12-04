import { Mail, MapPin } from 'lucide-react'
import Section from '../components/ui/Section'
import { contact } from '../data/site'
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons'

// Links only — no contact form (SPEC §2).
const icons = { Email: Mail, GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Location: MapPin }

export default function Contact() {
  return (
    <Section id="contact">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {contact.map((entry) => {
          const Icon = icons[entry.label] ?? MapPin
          const body = (
            <>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-accent">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-text-muted">{entry.label}</span>
                <span className="block font-medium break-words">{entry.value}</span>
              </span>
            </>
          )

          return entry.href ? (
            <a
              key={entry.label}
              href={entry.href}
              {...(entry.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
              className="flex items-center gap-4 rounded-2xl border border-border bg-bg-soft p-6 transition-colors hover:border-accent"
            >
              {body}
            </a>
          ) : (
            <div key={entry.label} className="flex items-center gap-4 rounded-2xl border border-border bg-bg-soft p-6">
              {body}
            </div>
          )
        })}
      </div>
    </Section>
  )
}
