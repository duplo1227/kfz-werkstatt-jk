<script setup lang="ts">
import { services } from '~/data/services'
</script>

<template>
  <!-- 3. LEISTUNGEN – cards (data: data/services.ts) -->
  <section id="leistungen" class="section-services">
    <div class="container">
      <h2 class="section-title">Leistungen</h2>
      <!-- TODO: confirm with client – service descriptions and prices are placeholder copy -->
      <div class="services-grid">
        <article v-for="s in services" :key="s.title" class="service-item">
          <div class="service-icon" aria-hidden="true">
            <!-- eslint-disable-next-line vue/no-v-html -- static icon markup from data/services.ts -->
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" v-html="s.icon" />
          </div>
          <h3 class="service-title">{{ s.title }}</h3>
          <p class="service-desc">{{ s.desc }}</p>
          <p v-if="s.price !== null" class="service-price">ab {{ s.price }} €</p>
        </article>
      </div>
    </div>
  </section>
</template>
