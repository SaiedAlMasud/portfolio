import { useEffect, useState } from 'react'

// Decides whether the hero can run the live WebGL scene. Everything here runs
// before the three/R3F/drei chunk is requested, so unsupported devices never
// download it (SPEC §5: small/low-power devices get the static fallback).
const MIN_WIDTH = 768

let webglSupport
let lowPower

function hasWebGL() {
  if (webglSupport !== undefined) return webglSupport
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
    webglSupport = Boolean(context)
    // Release the probe context immediately so it does not count against the
    // browser's (small) WebGL context budget.
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webglSupport = false
  }
  return webglSupport
}

function isLowPowerDevice() {
  if (lowPower !== undefined) return lowPower

  const connection =
    navigator.connection ?? navigator.mozConnection ?? navigator.webkitConnection
  const memory = navigator.deviceMemory
  const cores = navigator.hardwareConcurrency

  lowPower =
    connection?.saveData === true ||
    ['slow-2g', '2g', '3g'].includes(connection?.effectiveType) ||
    (typeof memory === 'number' && memory > 0 && memory < 4) ||
    (typeof cores === 'number' && cores > 0 && cores <= 2)

  return lowPower
}

function canRunScene() {
  if (typeof window === 'undefined') return false
  return window.innerWidth >= MIN_WIDTH && !isLowPowerDevice() && hasWebGL()
}

// 'pending' while the capability check is still running (first paint), then
// 'live' or 'static'. Reduced motion always wins.
export function useHeroSceneMode(reducedMotion) {
  const [supported, setSupported] = useState(null)

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${MIN_WIDTH}px)`)
    const update = () => setSupported(canRunScene())

    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  if (reducedMotion) return 'static'
  if (supported === null) return 'pending'
  return supported ? 'live' : 'static'
}
