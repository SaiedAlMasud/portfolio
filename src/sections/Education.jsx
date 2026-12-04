import Section from '../components/ui/Section'
import { education, moreBlocks } from '../data/site'

export default function Education() {
  return (
    <Section id="education">
      <div className="grid gap-10 lg:grid-cols-2">
        <ol className="ml-3 border-l border-border">
          {education.map((entry) => (
            <li key={entry.degree} className="relative pb-8 pl-8 last:pb-0">
              <span
                className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <div className="rounded-2xl border border-border bg-bg-soft p-6">
                <p className="text-sm text-accent">{entry.period}</p>
                <h3 className="mt-1 font-display text-lg font-semibold">{entry.degree}</h3>
                <p className="text-text-muted">{entry.school}</p>
                <p className="mt-2 text-sm font-medium">{entry.result}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-6">
          {moreBlocks.map((block) => (
            <div key={block.title} className="rounded-2xl border border-border bg-bg-soft p-6">
              <h3 className="font-display text-lg font-semibold">{block.title}</h3>
              <ul className="mt-3 flex flex-col gap-2 text-text-muted" role="list">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
