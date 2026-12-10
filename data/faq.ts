// Used for the accordion AND the FAQPage JSON-LD – keep both in sync by editing only here.
export interface FaqItem { question: string, answer: string }

export const faq: FaqItem[] = [
  {
    question: 'Muss ich vorher einen Termin machen?',
    answer: 'Wir empfehlen einen Termin, damit wir Zeit für Ihr Auto einplanen können. Rufen Sie einfach an: 040 89 72 85 99.',
  },
  {
    question: 'Reparieren Sie alle Automarken?',
    answer: 'Ja, als freie Werkstatt arbeiten wir an allen gängigen Marken.',
  },
  {
    question: 'Bleibt die Herstellergarantie erhalten?',
    answer: 'Grundsätzlich ja: Wird die Wartung nach Herstellervorgaben durchgeführt, bleibt die Garantie auch bei einer freien Werkstatt erhalten. Sprechen Sie uns bei der Terminvereinbarung gern darauf an.',
  },
  {
    question: 'Bekomme ich vorher einen Kostenvoranschlag?',
    answer: 'Ja. Bevor wir mit einer Reparatur beginnen, sagen wir Ihnen, was sie kostet.',
  },
  {
    question: 'Haben Sie samstags geöffnet?',
    answer: 'Ja, Montag bis Samstag von 8 bis 18 Uhr. Sonntags ist die Werkstatt geschlossen.',
  },
  {
    question: 'Wo finde ich Sie?',
    answer: 'Am Billbrookdeich 60 in 22113 Hamburg-Billbrook – gut erreichbar aus Billstedt, Rothenburgsort, Hamm und Horn.',
  },
]
