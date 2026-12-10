<script setup lang="ts">
import { business } from '~/data/business'
import { reviews } from '~/data/reviews'

const grid = ref<HTMLElement | null>(null)
useReveal(grid)
</script>

<template>
  <!-- 6. BEWERTUNGEN (data: data/reviews.ts) -->
  <section id="bewertungen" class="section-reviews">
    <div class="container">
      <h2 class="section-title">Bewertungen</h2>
      <div ref="grid" class="reviews-grid">
        <article v-for="r in reviews" :key="r.name" class="review-card">
          <div class="review-top">
            <div class="review-author">
              <!-- TODO: these are placeholder reviews (isExample: true in data/reviews.ts) – replace with real Google reviews before going live -->
              <span class="review-initial" aria-hidden="true">{{ r.name.charAt(0) }}</span>
              <div class="review-name">{{ r.name }}</div>
            </div>
            <div class="review-stars" role="img" :aria-label="`${r.rating} von 5 Sternen`">
              <svg
                v-for="n in 5"
                :key="n"
                viewBox="0 0 24 24"
                :fill="n <= r.rating ? 'currentColor' : 'none'"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              ><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2" /></svg>
            </div>
          </div>
          <h3 class="review-title">{{ r.title }}</h3>
          <p class="review-excerpt">{{ r.text }}</p>
        </article>
      </div>

      <div class="reviews-link-wrap">
        <a :href="business.googleMapsProfile" target="_blank" rel="noopener noreferrer" class="reviews-link">
          Alle Bewertungen bei Google ansehen →<span class="sr-only"> (öffnet in neuem Tab)</span>
        </a>
      </div>
    </div>
  </section>
</template>
