import Section from '../components/ui/Section'
import { skills } from '../data/site'

// No percentage bars (SPEC §6).
export default function Skills() {
  return (
    <Section id="skills">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-border bg-bg-soft p-6"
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
          </div>
        ))}
      </div>
    </Section>
  )
}
