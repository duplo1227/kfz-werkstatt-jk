<script setup lang="ts">
import { business } from '~/data/business'
import { reviews } from '~/data/reviews'
</script>

<template>
  <!-- 6. BEWERTUNGEN (cards from data/reviews.ts + Google link) -->
  <section id="bewertungen" class="px-4 py-section-sm lg:px-0 lg:py-section-lg bg-surface-container border-y border-outline">
    <div class="flex flex-col gap-6 lg:gap-10 lg:max-w-[1200px] lg:mx-auto lg:px-6">
      <div class="flex flex-col gap-1 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
        <div class="flex flex-col gap-1 lg:gap-2">
          <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface-container">
            Bewertungen
          </h2>
          <p class="font-body text-body-md text-on-surface-muted">
            <span class="lg:hidden">★ {{ business.rating }} bei Google · {{ business.reviewCount }} Bewertungen</span>
            <span class="hidden lg:inline">★ {{ business.rating }} von 5 Sternen bei {{ business.reviewCount }} Google-Bewertungen.</span>
          </p>
        </div>
        <a
          :href="business.googleMapsProfile"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden lg:inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-sm bg-surface text-on-surface border border-outline-strong hover:bg-graphite hover:text-on-graphite focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change"
        >
          <span class="font-label text-label-lg">Alle Bewertungen bei Google ansehen</span>
          <AppIcon name="open_in_new" class="text-[18px]" />
          <span class="sr-only">(öffnet in neuem Tab)</span>
        </a>
      </div>

      <div class="flex flex-col gap-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:items-stretch">
        <article
          v-for="(r, i) in reviews"
          :key="i"
          class="h-full flex flex-col gap-3 p-4 lg:justify-between lg:gap-4 lg:p-6 rounded-md bg-surface text-on-surface border border-outline"
        >
          <div class="flex flex-col gap-3">
            <div class="flex items-center gap-1 text-star-amber" role="img" :aria-label="`${r.rating} von 5 Sternen`">
              <AppIcon
                v-for="n in 5"
                :key="n"
                :name="n <= r.rating ? 'star' : 'star_outline'"
                class="text-[18px] lg:text-[20px]"
              />
            </div>
            <p class="font-body text-body-md text-on-surface-muted italic text-pretty">
              {{ r.text }}
            </p>
          </div>
          <footer class="lg:pt-3 lg:border-t lg:border-outline flex items-center justify-between">
            <span class="font-label text-label-md text-on-surface">{{ r.author }}</span>
            <span class="font-label text-label-sm text-on-surface-muted">
              {{ r.isExample ? 'Beispielbewertung' : 'Google-Bewertung' }}
            </span>
          </footer>
        </article>
      </div>

      <a
        :href="business.googleMapsProfile"
        target="_blank"
        rel="noopener noreferrer"
        class="lg:hidden inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-4 py-3 rounded-sm bg-surface text-on-surface border border-outline-strong hover:bg-graphite hover:text-on-graphite focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change"
      >
        <span class="font-label text-label-lg">Alle Bewertungen bei Google ansehen</span>
        <AppIcon name="open_in_new" class="text-[18px]" />
        <span class="sr-only">(öffnet in neuem Tab)</span>
      </a>
    </div>
  </section>
</template>
