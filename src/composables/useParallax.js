import { onMounted, onUnmounted } from 'vue'

// Applies scroll-linked translateY to any [data-parallax="0.2"] element within
// the calling component's DOM, layering depth into hero/section backgrounds.
export function useParallax() {
  let ticking = false

  function apply() {
    const y = window.scrollY
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.2
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`
    })
    ticking = false
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(apply)
      ticking = true
    }
  }

  onMounted(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return
    window.addEventListener('scroll', onScroll, { passive: true })
    apply()
  })

  onUnmounted(() => window.removeEventListener('scroll', onScroll))
}
