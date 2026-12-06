import Lenis from 'lenis'

let lenis = null
let rafId = null

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Create the single Lenis instance for the page (no-op with reduced motion). */
export function initLenis() {
  if (lenis || prefersReducedMotion()) return lenis

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
  })

  const raf = (time) => {
    lenis?.raf(time)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)

  // Route in-page anchor links through Lenis for a smooth glide.
  document.addEventListener('click', onAnchorClick)
  return lenis
}

function onAnchorClick(e) {
  const link = e.target.closest?.('a[href^="#"]')
  if (!link || e.defaultPrevented) return
  const id = link.getAttribute('href')
  if (id === '#' || id.length < 2) return
  const target = id === '#top' ? 0 : document.querySelector(id)
  if (target === null) return
  e.preventDefault()
  scrollToTarget(target)
  history.replaceState(null, '', id)
}

/** Scroll to an element (offset below the nav) or to an absolute pixel position. */
export function scrollToTarget(target) {
  const isNumber = typeof target === 'number'
  if (lenis) {
    // Lenis already honours html { scroll-padding-top }, which clears the fixed nav
    lenis.scrollTo(target, { duration: 1.2 })
  } else if (isNumber) {
    window.scrollTo({ top: target, behavior: 'smooth' })
  } else {
    target.scrollIntoView({ behavior: 'smooth' })
  }
}

export function getLenis() {
  return lenis
}

/** Pause page scrolling while overlays are open. */
export function lockScroll(locked) {
  if (lenis) {
    locked ? lenis.stop() : lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

export function destroyLenis() {
  document.removeEventListener('click', onAnchorClick)
  if (rafId) cancelAnimationFrame(rafId)
  lenis?.destroy()
  lenis = null
}
