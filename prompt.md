I'm attaching an HTML file with the finished design of a one-page website for a car repair shop in Hamburg. Rebuild it as a production-ready Nuxt 3 project.

MOST IMPORTANT RULE
The visual design must stay exactly the same as the attached HTML: layout, colors, spacing, fonts, images, animations, hero parallax, FAQ accordion and the mobile sticky bar. Do not "improve" or restyle anything. Only change the things listed under "Required changes" below.

STACK
- Nuxt 3, TypeScript, Vue Single File Components
- Keep the existing CSS: move it into a global stylesheet or scoped component styles. Do not convert it to Tailwind.
- One page component per section: Header, Hero, Services, Benefits, Steps, Reviews, Faq, Location, CallBand, ContactForm, Footer, MobileBar
- Keep the JavaScript behaviour (hero entrance, parallax, IntersectionObserver reveals, accordion) as Vue composables/onMounted logic, and respect prefers-reduced-motion as in the original.

BUSINESS DATA (use exactly)
- Name: Kfz-Werkstatt Janusz Kotlowski
- Address: Billbrookdeich 60, 22113 Hamburg
- Phone: 040 89 72 85 99 (tel:+494089728599)
- Opening hours: Mon–Sat 08:00–18:00, Sunday closed
- Google: 4.4 stars, over 140 reviews. Google Maps profile: https://maps.google.com/?cid=1622612165246466591

REQUIRED CHANGES
1. Fonts: self-host Barlow Condensed via @fontsource. No requests to fonts.googleapis.com (GDPR).
2. Images: download the demo images into /public/images and use local paths. Keep them for now; they will be replaced with real photos later. Add a short HTML comment "DEMO image – replace" at each one.
3. Header: make it sticky (position: sticky; top: 0).
4. Font sizes: body text, service titles, review text, FAQ answers, address/opening hours must be at least 15–16px. Form inputs should be 16–17px (currently 22px).
5. FAQ: change the heading to "Häufige Fragen". Use formal "Sie" everywhere. Replace the placeholder answers with these:
   - Muss ich vorher einen Termin machen? → Wir empfehlen einen Termin, damit wir Zeit für Ihr Auto einplanen können. Rufen Sie einfach an: 040 89 72 85 99.
   - Reparieren Sie alle Automarken? → Ja, als freie Werkstatt arbeiten wir an allen gängigen Marken.
   - Bleibt die Herstellergarantie erhalten? → Grundsätzlich ja: Wird die Wartung nach Herstellervorgaben durchgeführt, bleibt die Garantie auch bei einer freien Werkstatt erhalten. Sprechen Sie uns bei der Terminvereinbarung gern darauf an.
   - Bekomme ich vorher einen Kostenvoranschlag? → Ja. Bevor wir mit einer Reparatur beginnen, sagen wir Ihnen, was sie kostet.
   - Haben Sie samstags geöffnet? → Ja, Montag bis Samstag von 8 bis 18 Uhr. Sonntags ist die Werkstatt geschlossen.
   - Wo finde ich Sie? → Am Billbrookdeich 60 in 22113 Hamburg-Billbrook – gut erreichbar aus Billstedt, Rothenburgsort, Hamm und Horn.
   Also add FAQPage structured data (JSON-LD) with these questions.
6. Remove all unverified claims:
   - "Bei Bedarf holen wir es auch ab" (pickup service)
   - the directions text about A7/Volkspark, parking in front of the door and public transport. Replace it with: "Die Werkstatt liegt im Hamburger Osten, direkt am Billbrookdeich – gut erreichbar aus Billstedt, Rothenburgsort, Hamm und Horn."
   - "So & Feiertage" → "Sonntag"
   - any image alt text saying "Inhaber" (owner)
7. Reviews: keep the card design, but put the review data in a single array in one file (data/reviews.ts) so I can replace it with real Google reviews later. Change the label "Google Bewertung" to "Beispielbewertung" until real reviews are added. Fill the stars. "Alle Bewertungen bei Google ansehen" links to the Google Maps profile above.
8. Map: remove the fictional street names (keep only "Billbrookdeich"). The map is a static graphic linking to Google Maps directions. Do not embed Google Maps.
9. Contact form:
   - Add an optional field "Wunschtermin".
   - The privacy checkbox text links to /datenschutz.
   - Submit to a Nuxt server route (server/api/contact.post.ts). It validates the input (required: name, phone, message, privacy consent) and sends an email to the owner via SMTP (nodemailer). SMTP credentials and the recipient address come from runtime config / .env, never hardcoded.
   - Add a hidden honeypot field and simple rate limiting against spam.
   - Show success and error states in the existing design style. Do not store form data anywhere else.
10. Footer: replace "Made by godezign®" with "Website von EvolaTec" linking to https://evolatec.de. Impressum and Datenschutz link to /impressum and /datenschutz.
11. Create pages /impressum and /datenschutz with the same header and footer and a clean text layout. Use placeholder content marked with [AUSFÜLLEN] for data I will fill in later (owner name, legal form, email, USt-IdNr., Handwerkskammer). The Datenschutz page must mention: hosting, contact form, self-hosted fonts, no tracking, no cookies.

SEO
- <title>: "Kfz-Werkstatt Billbrook | Kotlowski – Hamburg"
- meta description: "Freie Kfz-Werkstatt in Hamburg-Billbrook: Inspektion, Reparatur, Bremsen & mehr für alle Marken. Mo–Sa 8–18 Uhr. Jetzt Termin anfragen: 040 89 72 85 99"
- html lang="de", one H1, H2 per section
- JSON-LD of type AutoRepair with name, address, phone, opening hours, geo (53.5385398, 10.084313) and areaServed (Billbrook, Billstedt, Rothenburgsort, Hamm, Horn). Do not add aggregateRating.
- Open Graph tags, favicon placeholder, sitemap.xml, robots.txt
- Images: width/height set, loading="lazy" below the fold, modern formats via @nuxt/image if possible

QUALITY
- No cookie banner needed: no tracking, no third-party embeds.
- Lighthouse target: 90+ in Performance, Accessibility, Best Practices and SEO on mobile.
- Keyboard accessible: visible focus states; aria-expanded on the FAQ buttons.
- Output: a full project structure with all files, package.json, .env.example and a short README covering setup, build and deployment (static generation with `nuxt generate` plus the server route, or Node server, whichever fits the form best — explain the choice).