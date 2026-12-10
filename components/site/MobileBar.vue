<script setup lang="ts">
import { business } from '~/data/business'

const link = useHomeLink()
</script>

<template>
  <!-- MOBILE STICKY BOTTOM BAR (2 equal buttons >= 48px), hidden on desktop -->
  <nav aria-label="Schnellzugriff Mobil" class="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-graphite border-t border-outline-dark p-2.5 grid grid-cols-2 gap-2.5">
    <a
      :href="business.phoneHref"
      class="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 py-2.5 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change"
    >
      <AppIcon name="call" class="text-[20px]" />
      <span class="font-label text-label-lg">Anrufen</span>
    </a>
    <a
      :href="link('termin-anfragen')"
      class="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 py-2.5 rounded-sm bg-graphite-elevated text-on-graphite-elevated border border-outline-dark hover:bg-surface-container hover:text-on-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change"
    >
      <AppIcon name="calendar_month" class="text-[20px]" />
      <span class="font-label text-label-lg">Termin anfragen</span>
    </a>
  </nav>
</template>
