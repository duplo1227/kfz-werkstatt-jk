// Simple in-memory sliding-window rate limiter (per server process).
// Good enough for a single Node instance; use Redis etc. if you scale horizontally.
const WINDOW_MS = 15 * 60 * 1000
const MAX_REQUESTS = 5
const hits = new Map<string, number[]>()

export function isRateLimited(key: string): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter(t => now - t < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent)
    return true
  }
  recent.push(now)
  hits.set(key, recent)

  // Housekeeping so the map cannot grow without bound.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every(t => now - t >= WINDOW_MS)) hits.delete(k)
    }
  }
  return false
}
