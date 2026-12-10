<script setup lang="ts">
import { business } from '~/data/business'
</script>

<template>
  <!-- 2. HERO (stacked on mobile, split layout on desktop, dark graphite) -->
  <section class="bg-graphite text-on-graphite px-4 py-8 lg:px-0 lg:py-section-lg border-b border-outline-dark">
    <div class="flex flex-col gap-5 lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
      <div class="flex flex-col gap-5 lg:col-span-7 lg:gap-6">
        <h1 class="font-display text-display-lg-mobile lg:text-display-lg text-on-graphite text-balance">
          Ihre Kfz-Werkstatt in Hamburg-Billbrook
        </h1>
        <p class="font-body text-body-md lg:text-body-lg text-on-graphite-muted lg:max-w-prose text-pretty">
          Inspektion, Reparatur und Wartung für alle Marken – ehrlich, schnell und zu fairen Preisen. Montag bis Samstag für Sie da.
        </p>

        <div class="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:gap-4 lg:pt-2">
          <a
            :href="business.phoneHref"
            class="inline-flex items-center justify-center gap-2 min-h-[48px] w-full lg:w-auto px-5 lg:px-6 py-3 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change"
          >
            <AppIcon name="call" class="text-[20px]" />
            <span class="font-label text-label-lg">Jetzt anrufen</span>
          </a>
          <a
            href="#termin-anfragen"
            class="inline-flex items-center justify-center gap-2 min-h-[48px] w-full lg:w-auto px-5 lg:px-6 py-3 rounded-sm bg-graphite-elevated text-on-graphite-elevated border border-outline-dark hover:bg-surface-container hover:text-on-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change"
          >
            <span class="font-label text-label-lg">Termin anfragen</span>
          </a>
        </div>

        <p class="font-label text-label-md text-on-graphite pt-2 border-t border-outline-dark flex items-start lg:items-center gap-2">
          <span class="text-safety-orange shrink-0" aria-hidden="true">★</span>
          <span>{{ business.rating }} bei Google · {{ business.reviewCount }} Bewertungen · Mo–Sa 8–18 Uhr</span>
        </p>
      </div>

      <!-- DEMO image – replace: Werkstattfoto (Hebebühne, Werkzeugwand, Arbeitsbereich).
           Swap this placeholder for <NuxtImg src="/images/werkstatt.jpg" width="800" height="600" alt="…" class="aspect-[16/10] lg:aspect-[4/3] w-full object-cover rounded-md" /> -->
      <div class="lg:col-span-5">
        <div class="aspect-[16/10] lg:aspect-[4/3] w-full rounded-md bg-graphite-elevated border border-outline-dark flex flex-col items-center justify-center gap-2 lg:gap-3 p-4 lg:p-6 text-center">
          <AppIcon name="photo_camera" class="text-[32px] lg:text-[40px] text-on-graphite-muted" />
          <span class="font-body text-title-md text-on-graphite">Foto: Werkstatt</span>
          <span class="font-body text-body-md text-on-graphite-muted lg:max-w-xs">
            <span class="lg:hidden">Hebebühne &amp; Arbeitsbereich am Billbrookdeich 60</span>
            <span class="hidden lg:inline">Platzhalter für reales Werkstattfoto (Hebebühne, Werkzeugwand und Arbeitsbereich am Billbrookdeich 60).</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
