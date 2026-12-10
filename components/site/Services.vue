<script setup lang="ts">
import { services } from '~/data/services'
</script>

<template>
  <!-- 3. LEISTUNGEN (1 column mobile, 3 columns desktop) -->
  <section id="leistungen" class="px-4 py-section-sm lg:px-0 lg:py-section-lg bg-surface">
    <div class="flex flex-col gap-6 lg:gap-10 lg:max-w-[1200px] lg:mx-auto lg:px-6">
      <div class="flex flex-col gap-2 lg:max-w-2xl">
        <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Unsere Leistungen
        </h2>
        <p class="font-body text-body-md text-on-surface-muted text-pretty">
          <span class="lg:hidden">Wartung und Reparatur für alle Marken – nach Herstellervorgaben und mit klaren Preisen.</span>
          <span class="hidden lg:inline">Fachgerechte Wartung und Reparatur für Pkw und Transporter aller Marken – nach Herstellervorgaben und mit klaren Absprachen.</span>
        </p>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 lg:items-stretch">
        <article
          v-for="s in services"
          :key="s.title"
          class="h-full flex items-start gap-4 p-4 lg:flex-col lg:items-stretch lg:gap-3 lg:p-6 rounded-md bg-surface-container text-on-surface-container border border-outline lg:hover:border-outline-strong transition-colors duration-state-change ease-state-change"
        >
          <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint shrink-0">
            <AppIcon :name="s.icon" class="text-[24px]" />
          </div>
          <div class="flex flex-col gap-1 lg:contents">
            <h3 class="font-title text-title-lg text-on-surface-container">{{ s.title }}</h3>
            <p class="font-body text-body-md text-on-surface-muted text-pretty">{{ s.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
