<script setup lang="ts">
import { business } from '~/data/business'
</script>

<template>
  <!-- 9. CALL BAND -->
  <section class="section-call" aria-labelledby="call-heading">
    <div class="call-bg-wrap">
      <!-- DEMO image – replace -->
      <NuxtImg
        src="/images/call-werkstatt.jpg"
        alt=""
        class="call-bg-img"
        width="1440"
        height="410"
        sizes="xs:300vw sm:200vw md:150vw lg:100vw xl:100vw xxl:100vw"
        format="webp"
        loading="lazy"
      />
    </div>

    <div class="container call-inner">
      <div class="call-left">
        <svg class="call-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <h2 id="call-heading" class="call-heading">Schnell &amp; unkompliziert:<br>Rufen Sie uns direkt an</h2>
      </div>

      <div class="call-right">
        <a :href="business.phoneHref" class="call-number">{{ business.phoneDisplay }}</a>
        <p class="call-hours">Mo–Sa: 08:00–18:00 Uhr</p>
      </div>
    </div>
  </section>
</template>
