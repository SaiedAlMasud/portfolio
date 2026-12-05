import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

// Leave room for the sticky navbar when jumping to a section.
const NAV_OFFSET = 80
const SCROLL_TO_EVENT = 'portfolio:scroll-to'

// Programmatic scrolls (e.g. revealing a focused project card) should go
// through Lenis while it is active, and fall back to native scrolling when it
// is not (reduced motion or a Lenis failure).
export function scrollToY(y) {
  if (typeof window === 'undefined' || !Number.isFinite(y)) return
  const event = new CustomEvent(SCROLL_TO_EVENT, {
    detail: { y },
    cancelable: true,
  })
  window.dispatchEvent(event)
  if (!event.defaultPrevented) window.scrollTo(0, y)
}

// Sections pinned by ScrollTrigger keep a transform after the pin releases, so
// getBoundingClientRect() would overshoot. offsetTop ignores transforms and
// gives the section's real place in the document. While a section is pinned it
// is position:fixed, so measure from its pin-spacer instead.
function getDocumentTop(element) {
  let node = element
  if (node.parentElement?.classList.contains('pin-spacer')) {
    node = node.parentElement
  }
  let top = 0
  while (node) {
    top += node.offsetTop
    node = node.offsetParent
  }
  return top
}

// Lenis scrolls the real window, so the existing scroll listener (progress
// bar) and IntersectionObserver (active nav link) keep working unchanged.
// The GSAP ticker drives Lenis and every Lenis scroll updates ScrollTrigger,
// which keeps pinned/scrubbed sections in sync with the smooth scroll.
export function useSmoothScroll() {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    let lenis
    try {
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        // The hook above is the single reduced-motion authority.
        respectReducedMotion: false,
      })
    } catch (error) {
      // If Lenis fails, the page still scrolls natively and content stays put.
      console.warn('Smooth scrolling disabled:', error)
      return undefined
    }

    const onScroll = () => ScrollTrigger.update()
    const tick = (time) => lenis.raf(time * 1000)

    const onScrollTo = (event) => {
      const y = Number(event.detail?.y)
      if (!Number.isFinite(y)) return
      event.preventDefault()
      lenis.scrollTo(y)
    }

    lenis.on('scroll', onScroll)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.addEventListener(SCROLL_TO_EVENT, onScrollTo)

    // Use one delegated handler instead of Lenis' built-in anchors: pinned
    // sections need their untransformed document position.
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      if (!link) return

      const hash = link.getAttribute('href')
      if (!hash || hash === '#') return

      let target
      try {
        target = document.getElementById(decodeURIComponent(hash.slice(1)))
      } catch {
        return
      }
      if (!target) return

      // Skip links must move keyboard focus as well as the viewport.
      if (link.hasAttribute('data-skip-link')) {
        target.focus({ preventScroll: true })
      }

      event.preventDefault()
      lenis.scrollTo(Math.max(0, getDocumentTop(target) - NAV_OFFSET))
      if (window.location.hash !== hash) {
        window.history.pushState(null, '', hash)
      }
    }

    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener(SCROLL_TO_EVENT, onScrollTo)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [reducedMotion])
}
