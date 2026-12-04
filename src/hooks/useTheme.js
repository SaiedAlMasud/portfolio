import { useSyncExternalStore } from 'react'

// Theme is stored on <html> as a .dark class and persisted in localStorage.
// The inline script in index.html applies it before first paint (no flash).
const STORAGE_KEY = 'theme'
const listeners = new Set()

function readStored() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'dark' || stored === 'light') return stored
  } catch {
    // localStorage unavailable — fall back to default dark.
  }
  return 'dark'
}

let theme = readStored()

function emit() {
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return theme
}

export function setTheme(next) {
  if (next !== 'dark' && next !== 'light') return
  theme = next
  document.documentElement.classList.toggle('dark', next === 'dark')
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Ignore — theme still applies for this session.
  }
  emit()
}

export function useTheme() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  return {
    theme: current,
    isDark: current === 'dark',
    toggleTheme: () => setTheme(current === 'dark' ? 'light' : 'dark'),
  }
}
