import { useSyncExternalStore } from 'react'

// Shared reduced-motion guard (SPEC §5). Every animation/Lenis setup reads
// this so motion can be switched off at runtime without hiding content.
const QUERY = '(prefers-reduced-motion: reduce)'

const mediaQuery =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(QUERY)
    : null

function subscribe(listener) {
  if (!mediaQuery) return () => {}
  mediaQuery.addEventListener('change', listener)
  return () => mediaQuery.removeEventListener('change', listener)
}

function getSnapshot() {
  return mediaQuery ? mediaQuery.matches : false
}

function getServerSnapshot() {
  return false
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
