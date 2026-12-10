<script setup lang="ts">
import { business } from '~/data/business'

const link = useHomeLink()
</script>

<template>
  <!-- 1. HEADER (sticky, solid graphite, no blur) -->
  <header class="sticky top-0 z-40 bg-graphite text-on-graphite border-b border-outline-dark">
    <div class="px-4 py-2.5 flex items-center justify-between gap-2 lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:py-0 lg:h-20 lg:gap-6">
      <a :href="link('top')" class="flex items-center gap-2.5 lg:gap-3 min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-safety-orange rounded-sm">
        <span class="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-sm bg-safety-orange text-on-safety-orange shrink-0">
          <AppIcon name="build" class="text-[20px] lg:text-[24px]" />
        </span>
        <span class="flex flex-col">
          <span class="font-title text-title-md leading-tight lg:text-title-lg lg:leading-none text-on-graphite">
            <span class="lg:hidden">{{ business.shortName }}</span>
            <span class="hidden lg:inline">{{ business.name }}</span>
          </span>
          <span class="font-label text-label-sm text-on-graphite-muted">
            <span class="lg:hidden">Billbrook</span>
            <span class="hidden lg:inline">Freie Werkstatt · Hamburg-Billbrook</span>
          </span>
        </span>
      </a>

      <nav aria-label="Hauptaktionen" class="flex items-center gap-2 lg:gap-3 shrink-0">
        <a
          :href="business.phoneHref"
          :aria-label="`${business.phoneDisplay} anrufen`"
          class="inline-flex items-center justify-center gap-2 min-w-[48px] min-h-[48px] px-3 lg:px-5 lg:py-2.5 rounded-sm bg-graphite-elevated text-on-graphite-elevated border border-outline-dark hover:bg-surface-container hover:text-on-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change"
        >
          <AppIcon name="call" class="text-[20px]" />
          <span class="hidden lg:inline font-label text-label-lg tabular-nums">{{ business.phoneDisplay }}</span>
        </a>
        <a
          :href="link('termin-anfragen')"
          class="inline-flex items-center justify-center gap-2 min-h-[48px] px-3.5 py-2 lg:px-5 lg:py-2.5 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change"
        >
          <span class="font-label text-label-md lg:hidden">Termin</span>
          <span class="hidden lg:inline font-label text-label-lg">Termin anfragen</span>
        </a>
      </nav>
    </div>
  </header>
</template>
