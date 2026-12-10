<script setup lang="ts">
import { business } from '~/data/business'

const link = useHomeLink()
</script>

<template>
  <!-- MOBILE STICKY BAR (visible ≤ 700px) -->
  <div class="mobile-bar" role="region" aria-label="Schnellkontakt">
    <a :href="business.phoneHref" class="mobile-bar-call">Anrufen</a>
    <a :href="link('termin')" class="mobile-bar-book">Termin anfragen</a>
  </div>
</template>
