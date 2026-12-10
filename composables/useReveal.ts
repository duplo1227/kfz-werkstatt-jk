import type { Ref } from 'vue'

// Subtle scroll reveal: opacity-only fade (300ms), triggered once.
// - Content is fully visible without JS (nothing is hidden in the server HTML).
// - Only blocks that start BELOW the viewport get hidden, so nothing visible flickers.
// - Small threshold: the fade starts as soon as a few pixels enter the viewport.
// - prefers-reduced-motion or no IntersectionObserver → no effect at all.
export function useReveal(target: Ref<HTMLElement | null>) {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    const el = target.value
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    el.classList.add('reveal-pending')
    observer = new IntersectionObserver((entries) => {
      if (!entries.some(e => e.isIntersecting)) return
      el.classList.add('reveal-done')
      el.classList.remove('reveal-pending')
      observer?.disconnect()
      observer = null
    }, { threshold: 0.01 })
    observer.observe(el)
  })

  onBeforeUnmount(() => observer?.disconnect())
}
