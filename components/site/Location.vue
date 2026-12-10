<script setup lang="ts">
import { business } from '~/data/business'
</script>

<template>
  <!-- 8. ANFAHRT & ÖFFNUNGSZEITEN -->
  <section id="anfahrt" class="px-4 py-section-sm lg:px-0 lg:py-section-lg bg-surface-container border-y border-outline">
    <div class="flex flex-col gap-6 lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start">
      <div class="flex flex-col gap-6 lg:col-span-6">
        <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface-container">
          Anfahrt &amp; Öffnungszeiten
        </h2>

        <div class="flex flex-col gap-2">
          <h3 class="font-body text-title-md text-on-surface-container">Adresse</h3>
          <address class="not-italic font-body text-body-md text-on-surface">
            {{ business.name }}<br>
            {{ business.street }}<span class="lg:hidden">, </span><br class="hidden lg:inline">
            {{ business.zip }} {{ business.city }}
          </address>
        </div>

        <div class="flex flex-col gap-2">
          <h3 class="hidden lg:block font-body text-title-md text-on-surface-container">Öffnungszeiten</h3>
          <table class="w-full text-left border-collapse">
            <caption class="sr-only">Öffnungszeiten</caption>
            <tbody class="divide-y divide-outline">
              <tr>
                <th scope="row" class="py-2.5 font-body font-normal text-body-md text-on-surface">
                  <span class="lg:hidden">Mo – Sa</span>
                  <span class="hidden lg:inline">Montag – Samstag</span>
                </th>
                <td class="py-2.5 font-label text-label-lg text-on-surface text-right tabular-nums">08:00 – 18:00 Uhr</td>
              </tr>
              <tr>
                <th scope="row" class="py-2.5 font-body font-normal text-body-md text-on-surface-muted">Sonntag</th>
                <td class="py-2.5 font-body text-body-md text-on-surface-muted text-right">Geschlossen</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex flex-col gap-2">
          <h3 class="hidden lg:block font-body text-title-md text-on-surface-container">Anfahrt</h3>
          <p class="font-body text-body-md text-on-surface-muted text-pretty">
            Die Werkstatt liegt im Hamburger Osten, direkt am Billbrookdeich – gut erreichbar aus Billstedt, Rothenburgsort, Hamm und Horn.
          </p>
        </div>

        <!-- DEMO image – replace: Werkstatteingang & Einfahrt Billbrookdeich 60 -->
        <div class="hidden lg:flex h-32 w-full rounded-md bg-surface-container-alt border border-outline items-center justify-center gap-3 px-4">
          <AppIcon name="photo_camera" class="text-[24px] text-on-surface-muted" />
          <span class="font-label text-label-md text-on-surface-muted">Foto: Werkstatteingang &amp; Einfahrt Billbrookdeich 60</span>
        </div>
      </div>

      <!-- Static map graphic (no embedded Google Maps, no tracking) – links to Google Maps directions -->
      <div class="lg:col-span-6 flex flex-col gap-4">
        <div class="lg:aspect-[4/3] w-full rounded-md bg-surface-container-alt border border-outline relative overflow-hidden flex flex-col items-center justify-center p-5 lg:p-6 text-center gap-3 lg:gap-4">
          <svg class="hidden lg:block w-full h-full absolute inset-0 text-outline opacity-60" viewBox="0 0 400 300" fill="none" aria-hidden="true">
            <path d="M0 90 L400 110" stroke="currentColor" stroke-width="6" />
            <path d="M0 210 L400 190" stroke="currentColor" stroke-width="3" />
            <path d="M120 0 L140 300" stroke="currentColor" stroke-width="4" />
            <path d="M270 0 L250 300" stroke="currentColor" stroke-width="3" />
          </svg>
          <div class="relative z-10 w-full lg:w-auto flex flex-col items-center gap-3 lg:bg-surface-container lg:p-6 lg:rounded-md lg:border lg:border-outline">
            <AppIcon name="location_on" class="text-[32px] lg:text-[36px] text-safety-orange" />
            <div class="flex flex-col gap-3 lg:gap-1">
              <span class="font-body text-title-md text-on-surface">Karten-Platzhalter: Billbrookdeich 60</span>
              <span class="font-body text-body-md text-on-surface-muted">
                <span class="lg:hidden">Statische Ansicht ohne Tracking</span>
                <span class="hidden lg:inline">22113 Hamburg-Billbrook (statische Ansicht ohne Tracking)</span>
              </span>
            </div>
            <a
              :href="business.directionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 min-h-[48px] w-full lg:w-auto px-5 lg:px-6 py-3 rounded-sm bg-graphite text-on-graphite hover:bg-graphite-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change"
            >
              <AppIcon name="directions" class="text-[20px]" />
              <span class="font-label text-label-lg">Route planen</span>
              <span class="sr-only">(Google Maps, öffnet in neuem Tab)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
