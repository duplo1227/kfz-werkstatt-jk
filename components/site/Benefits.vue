<script setup lang="ts">
const benefits = [
  { icon: 'directions_car', title: 'Alle Marken', text: 'Als freie Werkstatt betreuen wir alle gängigen Pkw- und Transportermarken.' },
  { icon: 'handshake', title: 'Ehrliche Beratung', text: 'Es wird nur repariert, was wirklich nötig ist – mit klaren Preisen vorab.' },
  { icon: 'person', title: 'Feste Ansprechperson', text: 'Sie sprechen direkt mit Janusz Kotlowski – persönlich statt Callcenter.' },
  { icon: 'schedule', title: 'Auch samstags geöffnet', text: 'Montag bis Samstag von 08:00 bis 18:00 Uhr für Sie erreichbar.' },
]
</script>

<template>
  <!-- 4. WARUM WIR (4 benefit blocks + photo) -->
  <section id="warum-wir" class="px-4 py-section-sm lg:px-0 lg:py-section-lg bg-surface-container border-y border-outline">
    <div class="flex flex-col gap-6 lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
      <div class="flex flex-col gap-6 lg:col-span-7 lg:gap-8">
        <div class="flex flex-col gap-2">
          <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface-container">
            <span class="lg:hidden">Warum wir</span>
            <span class="hidden lg:inline">Warum Kfz-Werkstatt Janusz Kotlowski</span>
          </h2>
          <p class="font-body text-body-md text-on-surface-muted text-pretty">
            <span class="lg:hidden">Inhabergeführt im Hamburger Osten – für Billbrook, Billstedt, Rothenburgsort, Hamm und Horn.</span>
            <span class="hidden lg:inline">Inhabergeführt im Hamburger Osten – für Autofahrer aus Billbrook, Billstedt, Rothenburgsort, Hamm und Horn.</span>
          </p>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          <div v-for="b in benefits" :key="b.title" class="flex items-start gap-4 p-4 lg:p-5 rounded-md bg-surface border border-outline">
            <AppIcon :name="b.icon" class="text-[24px] text-on-safety-orange-tint bg-safety-orange-tint p-2.5 rounded-sm box-content" />
            <div class="flex flex-col gap-1">
              <h3 class="font-body text-title-md text-on-surface">{{ b.title }}</h3>
              <p class="font-body text-body-md text-on-surface-muted">{{ b.text }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- DEMO image – replace: Foto aus der Werkstatt bei der Arbeit am Fahrzeug -->
      <div class="lg:col-span-5">
        <div class="aspect-[4/3] lg:aspect-[4/5] w-full rounded-md bg-surface-container-alt border border-outline flex flex-col items-center justify-center gap-2 lg:gap-3 p-4 lg:p-6 text-center">
          <AppIcon name="photo_camera" class="text-[32px] lg:text-[40px] text-on-surface-muted" />
          <span class="font-body text-title-md text-on-surface">Foto: Werkstatt</span>
          <span class="font-body text-body-md text-on-surface-muted lg:max-w-xs">
            Platzhalter für ein authentisches Foto aus der Werkstatt bei der Arbeit am Fahrzeug.
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
