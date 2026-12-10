<script setup lang="ts">
import { business } from '~/data/business'
import { googleRating } from '~/data/rating'

const showRating = googleRating.rating !== null && googleRating.reviewCount !== null
const ratingText = showRating ? googleRating.rating!.toLocaleString('de-DE', { minimumFractionDigits: 1 }) : ''

// Hero image: explicit widths up to the real source width (1536px) – no fake larger candidates,
// so the browser always gets (and reports) the true resolution. Served as WebP by @nuxt/image (IPX).
const img = useImage()
const heroSrc = '/images/hero-werkstatt.jpg' // DEMO image – replace
const heroWidths = [640, 960, 1280, 1536]
const heroSrcset = heroWidths.map(w => `${img(heroSrc, { width: w, format: 'webp' })} ${w}w`).join(', ')
const heroFallback = img(heroSrc, { width: 1536, format: 'webp' })
useHead({
  link: [{ rel: 'preload', as: 'image', imagesrcset: heroSrcset, imagesizes: '100vw', fetchpriority: 'high' }],
})
const lines = ['Ihre Kfz-', 'Werkstatt in', 'Hamburg-', 'Billbrook']
const checks = ['Mo–Sa: 08:00–18:00 Uhr', 'Billbrookdeich 60, Hamburg', 'Alle Marken · Freie Werkstatt']
</script>

<template>
  <!-- 2. HERO -->
  <section id="hero" class="hero">
    <div class="hero-bg-wrap">
      <!-- DEMO image – replace. TODO: workshop photo ≥ 2400px wide needed (current demo photo is upscaled; the dark gradient in main.css hides that) -->
      <img
        :src="heroFallback"
        :srcset="heroSrcset"
        sizes="100vw"
        alt="Fahrzeug auf einer Zwei-Säulen-Hebebühne in der Kfz-Werkstatt"
        class="hero-bg-img"
        width="1536"
        height="672"
        loading="eager"
        fetchpriority="high"
        decoding="async"
      >
    </div>

    <div class="container">
      <div class="hero-block">
        <div class="hero-content">
          <h1 class="hero-title">
            <span v-for="line in lines" :key="line" class="hero-line-mask"><span class="hero-line">{{ line }}</span></span>
          </h1>
          <p class="hero-subline">
            Inspektion, Reparatur und Wartung für alle Marken – ehrlich, schnell und zu fairen Preisen. Montag bis Samstag für Sie da.
          </p>
          <div class="hero-actions">
            <a :href="business.phoneHref" class="btn btn-white">Jetzt anrufen</a>
            <a href="#termin" class="btn btn-outline-white">Termin anfragen</a>
          </div>
          <!-- Rating from data/rating.ts – TODO: take real values from Google Business Profile.
               While rating/reviewCount are null only the opening hours are shown. -->
          <p class="hero-trust">
            <template v-if="showRating">★ {{ ratingText }} bei Google · über {{ googleRating.reviewCount }} Bewertungen · </template>Mo–Sa 8–18 Uhr
          </p>
        </div>

        <aside class="hero-card" aria-label="Direktkontakt und Termin">
          <p class="hero-card-label">Termin anfragen</p>
          <p class="hero-card-text">
            Schnell &amp; unkompliziert: Rufen Sie direkt an oder nutzen Sie das Kontaktformular unten auf der Seite. Wir melden uns zeitnah mit einem Termin.
          </p>
          <a :href="business.phoneHref" class="hero-card-phone">{{ business.phoneDisplay }}</a>
          <ul class="hero-card-list">
            <li v-for="c in checks" :key="c">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              <span>{{ c }}</span>
            </li>
          </ul>
          <a href="#termin" class="btn btn-dark btn-full hero-card-btn">Termin anfragen</a>
        </aside>
      </div>
    </div>
  </section>
</template>
