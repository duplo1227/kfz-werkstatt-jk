<script setup lang="ts">
import { business } from '~/data/business'

// TODO: real backend – DEMO_MODE shows the success message without sending anything.
// The server route server/api/contact.post.ts (validation, honeypot, rate limit, SMTP via
// nodemailer) is ready: set DEMO_MODE = false and configure SMTP in .env to send real emails.
const DEMO_MODE = true

type Status = 'idle' | 'sending' | 'success' | 'error'

const empty = () => ({
  name: '', telefon: '', email: '', fahrzeug: '', kennzeichen: '', wunschtermin: '', anliegen: '',
  datenschutz: false,
  website: '', // honeypot
})

const formEl = ref<HTMLFormElement | null>(null)
const form = reactive(empty())
const status = ref<Status>('idle')
const errorMessage = ref('')

async function onSubmit() {
  if (status.value === 'sending' || !formEl.value) return
  if (!formEl.value.checkValidity()) {
    formEl.value.reportValidity()
    return
  }

  if (DEMO_MODE) {
    Object.assign(form, empty())
    status.value = 'success'
    return
  }

  status.value = 'sending'
  try {
    await $fetch('/api/contact', { method: 'POST', body: { ...form } })
    Object.assign(form, empty())
    status.value = 'success'
  }
  catch (err: any) {
    errorMessage.value = err?.data?.message
      || `Ihre Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns an: ${business.phoneDisplay}.`
    status.value = 'error'
  }
}
</script>

<template>
  <!-- 10. CONTACT -->
  <section id="termin" class="section-contact">
    <div class="container contact-grid">
      <div>
        <h2 class="contact-heading">Termin anfragen</h2>
        <p class="contact-intro">
          Füllen Sie das Formular aus – wir melden uns schnell mit einem passenden Termin. Alternativ rufen Sie direkt an: <a :href="business.phoneHref">{{ business.phoneDisplay }}</a>
        </p>
      </div>

      <!-- method="post" + @submit.prevent: data is handled in JS and can never end up in the URL -->
      <form ref="formEl" class="contact-form" method="post" novalidate @submit.prevent="onSubmit">
        <label class="form-field">
          <span class="form-label">Name *</span>
          <input v-model.trim="form.name" type="text" name="name" class="form-input" placeholder="Vor- und Nachname" required maxlength="100" autocomplete="name">
        </label>
        <label class="form-field">
          <span class="form-label">Telefon *</span>
          <input v-model.trim="form.telefon" type="tel" name="telefon" class="form-input" placeholder="z. B. 040 123 456" required maxlength="40" autocomplete="tel">
        </label>
        <label class="form-field">
          <span class="form-label">E-Mail</span>
          <input v-model.trim="form.email" type="email" name="email" class="form-input" placeholder="name@beispiel.de" maxlength="200" autocomplete="email">
        </label>
        <label class="form-field">
          <span class="form-label">Fahrzeug</span>
          <input v-model.trim="form.fahrzeug" type="text" name="fahrzeug" class="form-input" placeholder="Marke, Modell, Baujahr" maxlength="150">
        </label>
        <label class="form-field">
          <span class="form-label">Kennzeichen</span>
          <input v-model.trim="form.kennzeichen" type="text" name="kennzeichen" class="form-input" placeholder="z. B. HH-AB 1234 (optional)" maxlength="20" autocomplete="off">
        </label>
        <label class="form-field">
          <span class="form-label">Wunschtermin</span>
          <input v-model.trim="form.wunschtermin" type="text" name="wunschtermin" class="form-input" placeholder="z. B. Donnerstag vormittags (optional)" maxlength="100">
        </label>
        <label class="form-field">
          <span class="form-label">Was soll gemacht werden? *</span>
          <textarea v-model.trim="form.anliegen" name="anliegen" class="form-textarea" placeholder="z. B. Inspektion fällig, Bremsen quietschen" required maxlength="3000" />
        </label>

        <!-- Honeypot: hidden from people, bots tend to fill it in -->
        <div class="form-hp" aria-hidden="true">
          <label>Website <input v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off"></label>
        </div>

        <label class="form-consent">
          <input v-model="form.datenschutz" type="checkbox" name="datenschutz" required>
          <span>Ich habe die <NuxtLink to="/datenschutz">Datenschutzerklärung</NuxtLink> gelesen und stimme der Verarbeitung meiner Daten zu. *</span>
        </label>

        <button type="submit" class="btn btn-dark btn-full form-submit" :disabled="status === 'sending'">
          {{ status === 'sending' ? 'Wird gesendet …' : 'Anfrage senden' }}
        </button>

        <p class="form-status" :class="{ 'is-visible': status === 'success' }" role="status" aria-live="polite">
          <template v-if="status === 'success'">Danke! Wir melden uns schnellstmöglich.</template>
        </p>
        <p class="form-status is-error" :class="{ 'is-visible': status === 'error' }" role="alert">
          <template v-if="status === 'error'">{{ errorMessage }}</template>
        </p>
      </form>
    </div>
  </section>
</template>
