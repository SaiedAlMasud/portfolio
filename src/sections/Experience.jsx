import Section from '../components/ui/Section'
import { experience } from '../data/site'

// Static timeline; the drawing line effect arrives in Phase 3.
export default function Experience() {
  return (
    <Section id="experience">
      <ol className="ml-3 border-l border-border">
        {experience.map((job) => (
          <li key={job.company} className="relative pb-8 pl-8 last:pb-0">
            <span
              className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            <div className="rounded-2xl border border-border bg-bg-soft p-6">
              <p className="text-sm text-accent">{job.period}</p>
              <h3 className="mt-1 font-display text-xl font-semibold">{job.role}</h3>
              <p className="font-medium">{job.company}</p>
              <p className="mt-3 text-text-muted">{job.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
