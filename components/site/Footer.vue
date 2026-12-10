<script setup lang="ts">
import { business } from '~/data/business'

const year = new Date().getFullYear()
</script>

<template>
  <!-- 11. FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          Kfz-Werkstatt<br>Janusz Kotlowski
        </div>
        <div>
          {{ business.street }}<br>{{ business.zip }} {{ business.city }}<br>
          <a :href="business.phoneHref" class="footer-phone">{{ business.phoneDisplay }}</a>
        </div>
        <div class="footer-hours">
          Mo–Sa: 08:00–18:00 Uhr<br>
          So: Geschlossen
        </div>
      </div>

      <div class="footer-bottom">
        <span>© {{ year }} {{ business.name }}</span>
        <NuxtLink to="/impressum">Impressum</NuxtLink>
        <NuxtLink to="/datenschutz">Datenschutz</NuxtLink>
        <a href="https://evolatec.de" target="_blank" rel="noopener">Website von EvolaTec</a>
      </div>
    </div>
  </footer>
</template>
