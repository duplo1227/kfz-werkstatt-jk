# Kfz-Werkstatt Janusz Kotlowski – Website

One-page site for a car repair shop in Hamburg-Billbrook, plus `/impressum` and `/datenschutz`.
Nuxt 3, TypeScript, Vue SFCs. The design comes from `design.md`; the requirements are in `prompt.md`.

The design's CSS is used unchanged in `assets/css/main.css`. Every change that `prompt.md` required
is marked there with `CHANGED:`.

## Setup

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env    # then fill in SMTP + site URL
npm run dev             # http://localhost:3000
```

## Build & run

```bash
npm run build           # → .output/  (pages are prerendered to static HTML)
npm start               # node .output/server/index.mjs  (PORT=3000 by default)
```

## Deployment: why a Node server rather than pure `nuxt generate`

The contact form has to send email through SMTP, and the SMTP password must never reach the browser.
That needs code running on a server, so the project builds with Nitro's **`node-server`** preset:

- `/`, `/impressum`, `/datenschutz`, `/sitemap.xml` and `/robots.txt` are **prerendered at build time**
  and served as static files, so they load as fast as a static site.
- Only `POST /api/contact` runs as server code (validation, honeypot, rate limit, nodemailer).

`nuxt generate` alone would produce a static site **without** the API route, and the form would not work.

**Typical deployment** (VPS or any Node host such as Hetzner, Uberspace or Plesk with Node):

1. `npm ci && npm run build` (on the server, or in CI on the **same CPU architecture**:
   `@nuxt/image` bundles native `sharp` binaries).
2. Copy `.output/` to the server and set the environment variables from `.env.example`.
3. Run `node .output/server/index.mjs` with a process manager (pm2, systemd), behind nginx or Caddy for HTTPS.
4. The reverse proxy must set `X-Forwarded-For`, because rate limiting uses the client IP.

Environment variables are read **at runtime**, except `NUXT_PUBLIC_SITE_URL`, which is baked into the
prerendered pages (canonical, OG, sitemap, JSON-LD). Set it **before** `npm run build`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NUXT_PUBLIC_SITE_URL` | Production URL without trailing slash (used at build time) |
| `NUXT_SMTP_HOST` / `NUXT_SMTP_PORT` / `NUXT_SMTP_SECURE` | SMTP server (`SECURE=true` for port 465) |
| `NUXT_SMTP_USER` / `NUXT_SMTP_PASS` | SMTP login |
| `NUXT_MAIL_FROM` | Sender address (must be allowed by the SMTP account) |
| `NUXT_MAIL_TO` | Recipient: the workshop's inbox |

## Contact form (`server/api/contact.post.ts`)

**Demo mode is on:** `DEMO_MODE = true` in `components/site/ContactForm.vue` shows the success message
without sending anything. To send real emails, set it to `false` and configure SMTP in `.env`.

- Required: name, phone, message and privacy consent. Email is optional but must be valid if given.
- Honeypot field `website`: if it's filled in, the server returns "success" without sending anything.
- Rate limit: 5 requests per IP per 15 minutes, held in memory (`server/utils/rateLimit.ts`).
  This works for a single Node process; use a shared store if you run several instances.
- Form data is only emailed. It is never stored or logged.

## Where to change content

| What | File |
| --- | --- |
| Name, address, phone, Google links, geo | `data/business.ts` |
| Services | `data/services.ts` |
| FAQ (accordion **and** FAQPage JSON-LD) | `data/faq.ts` |
| Reviews: replace with real Google reviews, set `isExample: false` | `data/reviews.ts` |
| Google rating line in the hero (`null` hides it) | `data/rating.ts` |
| Service descriptions and "ab … €" prices (`null` hides the price) | `data/services.ts` |
| Impressum / Datenschutz: fill every `[AUSFÜLLEN]` | `pages/impressum.vue`, `pages/datenschutz.vue` |
| Favicon placeholder | `public/favicon.svg` |
| Colours, spacing and all other styles | `assets/css/main.css` (CSS variables at the top) |

### Photos

The demo photos from the design were downloaded to `public/images/`. Each place that uses one is marked
`<!-- DEMO image – replace -->` (Hero, FAQ, CallBand). To replace a photo, overwrite the
file with a real photo of similar proportions and keep the same file name:

| File | Used in | Shape |
| --- | --- | --- |
| `hero-werkstatt.jpg` | Hero background, Open Graph image | wide, about 1536×672 |
| `faq-hebebuehne.jpg` | FAQ background | wide, about 1536×736 |
| `call-werkstatt.jpg` | Call band background | very wide, about 1536×437 |

`@nuxt/image` serves resized WebP versions automatically. The hero's srcset lists 640/960/1280/1536px
(`components/site/Hero.vue`): when a bigger photo arrives (≥ 2400px wide), add 1920 and 2400 there. For social sharing, a dedicated 1200×630 photo
is better; change `ogImage` in `pages/index.vue` when you have one.

### Animations

Kept deliberately minimal: a single 300ms opacity fade for the steps and reviews, once, only for blocks
that start below the screen (`composables/useReveal.ts`), plus the FAQ accordion. There is no parallax and
no movement. Everything is visible without JavaScript, and with reduced motion nothing animates at all.

## Privacy and GDPR

- Barlow Condensed is self-hosted through `@fontsource`, with no requests to `fonts.googleapis.com`.
  All other text uses system fonts (Arial, Georgia), as in the design.
- No cookies, tracking or third-party embeds. Google Maps is a plain link, not an embed, so no cookie banner is needed.

## Structure

```
app.vue, layouts/default.vue      header, footer, mobile sticky bar on every page
assets/css/main.css               the design's CSS (+ marked changes, legal page styles)
pages/index.vue                   homepage + SEO meta + AutoRepair & FAQPage JSON-LD
pages/impressum.vue, datenschutz.vue
components/site/*.vue             Header, Hero, Services, Benefits, Steps, Reviews, Faq,
                                  Location, CallBand, ContactForm, Footer, MobileBar
components/LegalPage.vue
composables/                      useReveal, useReducedMotion, useHomeLink
public/images/                    demo photos (replace)
data/*.ts                         content
server/api/contact.post.ts        form endpoint
server/routes/sitemap.xml.ts, robots.txt.ts
```
