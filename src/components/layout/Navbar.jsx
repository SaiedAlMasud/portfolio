import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, resume, site } from '../../data/site'
import ThemeToggle from '../ui/ThemeToggle'

// Sticky navbar with active-section highlight and a scroll progress bar
// (SPEC §4). Plain observer/scroll listener only — no animation libraries.
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const sections = ['hero', ...navLinks.map((link) => link.href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          // At the hero, no nav item is active.
          setActive(entry.target.id === 'hero' ? '' : entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const distance = doc.scrollHeight - doc.clientHeight
      setProgress(distance > 0 ? (window.scrollY / distance) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    // Move focus into the disclosure menu so keyboard users land on its first
    // link instead of tabbing through the hidden page behind it.
    menuRef.current?.querySelector('a')?.focus({ preventScroll: true })

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      // The menu unmounts, so return focus to the control that opened it.
      toggleRef.current?.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    toggleRef.current?.focus({ preventScroll: true })
  }

  const linkClass = (isActive) =>
    `text-sm transition-colors ${
      isActive ? 'text-accent' : 'text-text-muted hover:text-text'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6"
      >
        <a href="#hero" className="font-display text-lg font-bold">
          {site.name}
        </a>

        <ul className="hidden items-center gap-6 lg:flex" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href.slice(1) ? 'true' : undefined}
                className={linkClass(active === link.href.slice(1))}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={resume.href}
            download
            className="hidden items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-text transition-colors hover:border-accent hover:text-accent md:inline-flex"
          >
            <Download size={15} aria-hidden="true" />
            {resume.label}
          </a>
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-text lg:hidden"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-border" aria-hidden="true">
          <div className="h-full bg-accent" style={{ width: `${progress}%` }} />
        </div>
      </nav>

      {menuOpen && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-border bg-bg px-6 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={active === link.href.slice(1) ? 'true' : undefined}
                  className={`block rounded-lg px-3 py-3 text-base ${
                    active === link.href.slice(1)
                      ? 'bg-bg-soft text-accent'
                      : 'text-text-muted hover:text-text'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={resume.href}
                download
                onClick={closeMenu}
                className="mt-2 flex items-center gap-2 rounded-lg bg-accent px-3 py-3 text-base font-medium text-accent-contrast"
              >
                <Download size={16} aria-hidden="true" />
                {resume.label}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
