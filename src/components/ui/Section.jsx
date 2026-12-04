import { navLinks } from '../../data/site'

// Shared section shell. The heading and aria-label are derived from the
// nav data in src/data/site.js so no copy is hardcoded here.
export default function Section({ id, children, className = '', ref }) {
  const title = navLinks.find((link) => link.href === `#${id}`)?.label ?? id

  return (
    <section
      id={id}
      ref={ref}
      aria-label={title}
      className={`scroll-mt-24 px-6 py-16 md:py-24 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          {title}
        </h2>
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  )
}
