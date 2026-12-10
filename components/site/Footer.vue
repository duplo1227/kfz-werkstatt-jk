<script setup lang="ts">
import { business } from '~/data/business'
</script>

<template>
  <!-- 10. FOOTER -->
  <footer class="bg-graphite text-on-graphite border-t border-outline-dark px-4 py-8 lg:px-0 lg:py-12">
    <div class="flex flex-col gap-4 lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
      <div class="flex flex-col gap-1 lg:col-span-5 lg:gap-2">
        <span class="font-title text-title-lg text-on-graphite">{{ business.name }}</span>
        <p class="font-body text-body-md text-on-graphite-muted">{{ business.street }}, {{ business.zip }} {{ business.city }}</p>
      </div>

      <div class="flex flex-col gap-1 lg:col-span-4 lg:gap-2">
        <span class="hidden lg:block font-label text-label-md text-on-graphite">Kontakt &amp; Zeiten</span>
        <a :href="business.phoneHref" class="font-body text-body-md text-on-graphite-muted underline lg:no-underline hover:text-on-graphite tabular-nums">Tel.: {{ business.phoneDisplay }}</a>
        <p class="font-body text-body-md text-on-graphite-muted">{{ business.hoursShort }}</p>
      </div>

      <div class="flex flex-col gap-1 pt-2 border-t border-outline-dark lg:pt-0 lg:border-t-0 lg:col-span-3 lg:items-end lg:gap-2">
        <div class="flex items-center gap-6 lg:flex-col lg:items-end lg:gap-2">
          <NuxtLink to="/impressum" class="min-h-[48px] inline-flex items-center font-body text-body-md text-on-graphite-muted hover:text-on-graphite underline">Impressum</NuxtLink>
          <NuxtLink to="/datenschutz" class="min-h-[48px] inline-flex items-center font-body text-body-md text-on-graphite-muted hover:text-on-graphite underline">Datenschutz</NuxtLink>
        </div>
        <a href="https://evolatec.de" target="_blank" rel="noopener" class="min-h-[48px] inline-flex items-center font-label text-label-md text-on-graphite-muted hover:text-on-graphite">Website von EvolaTec</a>
      </div>
    </div>
  </footer>
</template>
