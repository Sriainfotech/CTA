import Lenis from 'lenis'

let lenis = null

/** Inertia scrolling. Skipped when the visitor asks for reduced motion. */
export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({ autoRaf: true, lerp: 0.09 })
  return () => {
    lenis.destroy()
    lenis = null
  }
}

export function scrollTo(target, immediate = false) {
  if (lenis) {
    lenis.resize() // the page height may just have changed
    lenis.scrollTo(target, { immediate, force: true })
  }
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' })
  else target.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' })
}

export function lockScroll() {
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
  return () => {
    lenis?.start()
    document.documentElement.style.overflow = ''
  }
}
