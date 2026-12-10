// ─────────────────────────────────────────────────────────────────────────────
// Reviews shown on the homepage – the ONLY place review content lives.
//
// These are EXAMPLE reviews from the design, not real customer reviews.
// Replace them with real Google reviews (with the reviewer's permission), then
// set `isExample: false`. Cards show the reviewer's initial (no photos).
// ─────────────────────────────────────────────────────────────────────────────
export interface Review {
  name: string
  rating: 1 | 2 | 3 | 4 | 5
  title: string
  text: string
  isExample: boolean
}

export const reviews: Review[] = [
  {
    name: 'Michael B.',
    rating: 5,
    title: 'Schnelle Reparatur zum fairen Preis',
    text: 'Sehr zufrieden mit der Werkstatt. Faire Preise, schnelle Arbeit und eine ehrliche Beratung. Kann ich nur weiterempfehlen.',
    isExample: true,
  },
  {
    name: 'Sandra K.',
    rating: 5,
    title: 'Ehrlich und kompetent',
    text: 'Ich wurde gut informiert und habe genau verstanden, was gemacht werden musste. Das gibt Sicherheit.',
    isExample: true,
  },
  {
    name: 'Thomas R.',
    rating: 5,
    title: 'Termin wurde eingehalten',
    text: 'Pünktlich, freundlich und kompetent. Mein Auto wurde wie vereinbart repariert. Sehr zu empfehlen.',
    isExample: true,
  },
]
