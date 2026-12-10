// ─────────────────────────────────────────────────────────────────────────────
// Reviews shown on the homepage.
// These are PLACEHOLDERS. Replace them with real Google reviews (with the
// reviewer's permission) and then set `isExample` to false on each entry –
// the label switches from "Beispielbewertung" to "Google-Bewertung".
// ─────────────────────────────────────────────────────────────────────────────
export interface Review {
  author: string // e.g. initials "M. K."
  rating: 1 | 2 | 3 | 4 | 5
  text: string
  isExample: boolean
}

export const reviews: Review[] = [
  {
    author: 'M. K.',
    rating: 5,
    text: '[Platzhalter für echte Google-Bewertung #1: Hier wird eine verifizierte Kundenrezension aus Google Maps eingefügt.]',
    isExample: true,
  },
  {
    author: 'S. B.',
    rating: 5,
    text: '[Platzhalter für echte Google-Bewertung #2: Hier wird eine verifizierte Kundenrezension aus Google Maps eingefügt.]',
    isExample: true,
  },
  {
    author: 'T. H.',
    rating: 4,
    text: '[Platzhalter für echte Google-Bewertung #3: Hier wird eine verifizierte Kundenrezension aus Google Maps eingefügt.]',
    isExample: true,
  },
]
