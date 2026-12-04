import { Component, Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useHeroSceneMode } from '../../hooks/useHeroSceneMode'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useTheme } from '../../hooks/useTheme'
import HeroFallback from './HeroFallback'

// three + R3F + drei live only in this dynamically imported chunk. It is
// requested after the page has loaded and the browser is idle, so the hero
// copy always paints first (SPEC §5). Chunk/network failures resolve to an
// empty component, leaving the static backdrop in place instead of throwing.
const LazyHeroScene = lazy(() =>
  import('./HeroScene').catch((error) => {
    console.warn('[hero-scene] falling back to the static backdrop', error)
    return { default: () => null }
  }),
)

class SceneErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    // WebGL/context/driver failures land here; keep the static graphic instead.
    console.warn('[hero-scene] falling back to the static backdrop', error)
    this.props.onError?.()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function HeroBackdrop() {
  const root = useRef(null)
  const reducedMotion = useReducedMotion()
  const { theme } = useTheme()
  const mode = useHeroSceneMode(reducedMotion)

  const [inView, setInView] = useState(true)
  const [tabVisible, setTabVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden,
  )
  const [shouldLoad, setShouldLoad] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  // Single source of truth for the accent: the CSS token, which already flips
  // between #00D4FF (dark) and #0E7490 (light) with the theme.
  const accent = useMemo(() => {
    if (typeof window === 'undefined') return '#00d4ff'
    const fromCss = getComputedStyle(document.documentElement)
      .getPropertyValue('--accent')
      .trim()
    return fromCss || (theme === 'dark' ? '#00d4ff' : '#0e7490')
  }, [theme])

  // Keep rendering tied to the hero's on-screen visibility.
  useEffect(() => {
    const node = root.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting)
      },
      { rootMargin: '120px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // ...and to the tab being visible.
  useEffect(() => {
    const onVisibilityChange = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  // Start the chunk download only after `load`, during an idle period.
  useEffect(() => {
    if (mode !== 'live') return undefined

    let cancelled = false
    let idleId = 0
    let timerId = 0

    const start = () => {
      if (!cancelled) setShouldLoad(true)
    }
    const schedule = () => {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(start, { timeout: 2000 })
      } else {
        timerId = window.setTimeout(start, 600)
      }
    }

    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })

    return () => {
      cancelled = true
      window.removeEventListener('load', schedule)
      if (idleId) window.cancelIdleCallback(idleId)
      if (timerId) window.clearTimeout(timerId)
    }
  }, [mode])

  const handleReady = useCallback(() => setReady(true), [])
  const handleError = useCallback(() => setFailed(true), [])

  const sceneLive = mode === 'live' && shouldLoad && !failed
  const sceneVisible = sceneLive && ready
  const active = inView && tabVisible

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="hero-backdrop-mask pointer-events-none absolute inset-y-0 right-0 z-0 w-full select-none overflow-hidden md:w-[62%]"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 62% 44%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 70%)',
        }}
      />

      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          sceneVisible ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <HeroFallback />
      </div>

      {sceneLive ? (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            sceneVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <SceneErrorBoundary onError={handleError}>
            <Suspense fallback={null}>
              <LazyHeroScene
                accent={accent}
                isDark={theme === 'dark'}
                active={active}
                onReady={handleReady}
              />
            </Suspense>
          </SceneErrorBoundary>
        </div>
      ) : null}

      {/* Blends the scene into the next section instead of cutting it off. */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-bg to-transparent" />
    </div>
  )
}
