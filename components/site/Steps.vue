<script setup lang="ts">
const grid = ref<HTMLElement | null>(null)
useReveal(grid)

const steps = [
  { title: 'Termin anfragen', text: 'Rufen Sie an oder senden Sie eine Anfrage über das Formular. Wir bestätigen den Termin schnell.' },
  // CHANGED: pickup claim ("Bei Bedarf holen wir es auch ab") removed – not verified.
  { title: 'Fahrzeug bringen', text: 'Bringen Sie Ihr Fahrzeug zu uns in die Werkstatt am Billbrookdeich 60.' },
  { title: 'Abholen', text: 'Nach der Reparatur informieren wir Sie. Das Fahrzeug ist wieder bereit für die Straße.' },
]
</script>

<template>
  <!-- 5. SO LÄUFT'S AB -->
  <section id="ablauf" class="section-steps">
    <div class="container">
      <h2 class="section-title">So läuft’s ab</h2>
      <ol ref="grid" class="steps-grid" style="list-style: none; margin: 0; padding: 0;">
        <li v-for="(step, i) in steps" :key="step.title" class="step-item">
          <span class="step-badge" aria-hidden="true">{{ i + 1 }}</span>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-desc">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
