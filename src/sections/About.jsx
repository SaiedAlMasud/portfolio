import Section from '../components/ui/Section'
import { about } from '../data/site'

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <img
          src="/profile.png"
          alt="Saied Al Masud"
          width={640}
          height={640}
          loading="lazy"
          className="w-full max-w-xs rounded-3xl border border-border object-cover sm:max-w-sm md:max-w-none"
        />
        <p className="text-lg leading-relaxed text-text-muted">{about.text}</p>
      </div>
    </Section>
  )
}
