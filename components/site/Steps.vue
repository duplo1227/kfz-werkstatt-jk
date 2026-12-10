<script setup lang="ts">
import { business } from '~/data/business'

const steps = [
  {
    title: 'Termin anfragen',
    mobile: 'Kurz anrufen oder das Anfrageformular ausfüllen.',
    desktop: `Rufen Sie uns unter ${business.phoneDisplay} an oder senden Sie uns kurz Ihr Anliegen über das Formular.`,
  },
  {
    title: 'Fahrzeug bringen',
    mobile: 'Wagen zum Billbrookdeich 60 bringen und Umfang besprechen.',
    desktop: 'Sie bringen Ihren Wagen zum Billbrookdeich 60. Wir prüfen alles und besprechen den Umfang direkt.',
  },
  {
    title: 'Abholen',
    mobile: 'Nach unserem Anruf zuverlässig repariert abholen.',
    desktop: 'Sobald Ihr Fahrzeug fertig ist, melden wir uns telefonisch. Sie holen es zuverlässig repariert ab.',
  },
]
</script>

<template>
  <!-- 5. SO LÄUFT'S AB (3 numbered steps) -->
  <section id="ablauf" class="px-4 py-section-sm lg:px-0 lg:py-section-lg bg-surface">
    <div class="flex flex-col gap-6 lg:gap-10 lg:max-w-[1200px] lg:mx-auto lg:px-6">
      <div class="flex flex-col gap-2">
        <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          So läuft's ab
        </h2>
        <p class="hidden lg:block font-body text-body-md text-on-surface-muted">
          In drei klaren Schritten zurück auf die Straße.
        </p>
      </div>

      <ol class="flex flex-col gap-4 lg:grid lg:grid-cols-3 lg:gap-6">
        <li
          v-for="(step, i) in steps"
          :key="step.title"
          class="flex items-start gap-4 p-4 lg:flex-col lg:items-stretch lg:gap-3 lg:p-6 rounded-md bg-surface-container border border-outline"
        >
          <span
            class="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-sm font-headline text-headline-md shrink-0 tabular-nums"
            :class="i === steps.length - 1 ? 'bg-safety-orange text-on-safety-orange' : 'bg-graphite text-on-graphite'"
          >{{ i + 1 }}</span>
          <div class="flex flex-col gap-1 lg:contents">
            <h3 class="font-title text-title-lg text-on-surface-container">{{ step.title }}</h3>
            <p class="font-body text-body-md text-on-surface-muted">
              <span class="lg:hidden">{{ step.mobile }}</span>
              <span class="hidden lg:inline">{{ step.desktop }}</span>
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
