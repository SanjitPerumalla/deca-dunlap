import { onMounted, onUnmounted } from 'vue'

// Apple-style scroll storytelling primitive. Any element with [data-scroll-fx]
// gets a live `--p` CSS custom property (0 → 1) tracking how far it has
// travelled through the viewport, for scroll-linked scale/opacity/blur in CSS.
// Any element with [data-scroll-pin] gets `--p` tracking progress through its
// own scroll height (0 at its top, 1 at its bottom) for pinned/sticky sections.
export function useScrollProgress() {
  let ticking = false
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function clamp(n) {
    return Math.min(1, Math.max(0, n))
  }

  function update() {
    ticking = false
    const vh = window.innerHeight

    document.querySelectorAll('[data-scroll-fx]').forEach((el) => {
      const rect = el.getBoundingClientRect()
      const start = vh * 0.92
      const end = vh * 0.35
      const p = clamp((start - rect.top) / (start - end))
      el.style.setProperty('--p', p)
    })

    document.querySelectorAll('[data-scroll-pin]').forEach((el) => {
      const rect = el.getBoundingClientRect()
      const total = rect.height - vh
      const p = total > 0 ? clamp(-rect.top / total) : 0
      el.style.setProperty('--p', p)
    })

    // Fades/shrinks an element (typically a hero) as the page scrolls past
    // its own height, e.g. Apple product-page hero dissolve.
    document.querySelectorAll('[data-scroll-shrink]').forEach((el) => {
      const p = clamp(window.scrollY / el.offsetHeight)
      el.style.setProperty('--p', p)
    })
  }

  function onScroll() {
    if (!ticking) {
      ticking = true
      requestAnimationFrame(update)
    }
  }

  onMounted(() => {
    if (reduceMotion) return
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    update()
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })
}
