import { ArrowUpRight } from 'lucide-react'
import Section from '../components/ui/Section'
import { projects } from '../data/site'

// Static responsive grid (stack on mobile). Pinned horizontal scroll is Phase 3;
// missing links render no button (SPEC §6).
export default function Projects() {
  return (
    <Section id="projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-bg-soft"
          >
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              width={1280}
              height={720}
              className="aspect-video w-full object-cover"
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
    </Section>
  )
}
