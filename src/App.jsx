import ThemeToggle from './components/ui/ThemeToggle'
import { hero, site } from './data/site'

// Phase 1 shell: project config, data and theme toggle only.
// TODO(phase 2): replace this placeholder with the real sections layout.
function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <span className="font-semibold">{site.name}</span>
        <ThemeToggle />
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-4xl font-bold">{hero.title}</h1>
        <p className="mt-4 text-text-muted">{hero.line}</p>
        <p className="mt-8 text-sm text-text-muted">
          Placeholder shell — sections arrive in Phase 2.
        </p>
      </main>
    </div>
  )
}

export default App
