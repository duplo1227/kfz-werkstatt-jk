<script setup lang="ts">
import { business } from '~/data/business'
</script>

<template>
  <!-- Phone callout next to / above the contact form -->
  <aside class="flex flex-col gap-3 p-5 lg:gap-6 lg:p-8 rounded-md bg-graphite text-on-graphite border border-outline-dark">
    <div class="flex flex-col gap-2">
      <span class="hidden lg:block font-label text-label-md text-safety-orange uppercase">Direkter Draht</span>
      <h3 class="font-headline text-headline-md text-on-graphite">
        Schneller geht's telefonisch
      </h3>
      <p class="hidden lg:block font-body text-body-md text-on-graphite-muted text-pretty">
        Rufen Sie direkt in der Werkstatt an – so können wir offene Fragen und den passenden Termin sofort klären.
      </p>
    </div>

    <a
      :href="business.phoneHref"
      class="inline-flex items-center justify-center gap-2 lg:gap-3 min-h-[48px] lg:min-h-[56px] w-full px-4 py-3 lg:px-6 lg:py-4 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change"
    >
      <AppIcon name="call" class="text-[22px] lg:text-[24px]" />
      <span class="font-title text-title-lg lg:font-headline lg:text-headline-md tabular-nums">{{ business.phoneDisplay }}</span>
    </a>

    <div class="hidden lg:flex pt-4 border-t border-outline-dark flex-col gap-1">
      <span class="font-label text-label-md text-on-graphite">Erreichbarkeit</span>
      <span class="font-body text-body-md text-on-graphite-muted">Montag bis Samstag, 08:00 – 18:00 Uhr</span>
    </div>
  </aside>
</template>
