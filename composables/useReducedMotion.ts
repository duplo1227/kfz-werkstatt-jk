// True when the visitor asked the OS for reduced motion (client only).
export function prefersReducedMotion(): boolean {
  return Boolean(import.meta.client)
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
