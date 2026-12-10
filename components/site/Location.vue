<script setup lang="ts">
import { business } from '~/data/business'
</script>

<template>
  <!-- 8. ANFAHRT -->
  <section id="anfahrt" class="section-location">
    <div class="container">
      <h2 class="section-title">Anfahrt</h2>
      <div class="location-grid">
        <div class="location-info">
          <p class="location-address">{{ business.street }}, {{ business.zip }} {{ business.district }}</p>
          <p class="location-subheading">Öffnungszeiten:</p>
          <table class="hours-table" aria-label="Öffnungszeiten">
            <tbody>
              <tr>
                <td>Mo–Sa</td>
                <td>08:00–18:00 Uhr</td>
              </tr>
              <tr>
                <td>Sonntag</td>
                <td>Geschlossen</td>
              </tr>
            </tbody>
          </table>

          <p class="directions-heading">So kommen Sie hin:</p>
          <p class="directions-text">
            Die Werkstatt liegt im Hamburger Osten, direkt am Billbrookdeich – gut erreichbar aus Billstedt, Rothenburgsort, Hamm und Horn.
          </p>
        </div>

        <!-- Address card instead of a map (no Google embed, no tracking).
             TODO: optionally add a photo of the workshop front here once available. -->
        <div class="location-card">
          <svg class="location-card-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          <p class="location-card-name">{{ business.name }}</p>
          <address class="location-card-address">
            {{ business.street }}<br>
            {{ business.zip }} {{ business.district }}
          </address>
          <a :href="business.directionsUrl" target="_blank" rel="noopener noreferrer" class="btn btn-dark location-btn">
            Anfahrt planen<span class="sr-only"> (Google Maps, öffnet in neuem Tab)</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
