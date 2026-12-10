<script setup lang="ts">
type Status = 'idle' | 'sending' | 'success' | 'error'

const empty = () => ({
  name: '', telefon: '', email: '', fahrzeug: '', kennzeichen: '', wunschtermin: '', anliegen: '',
  datenschutz: false, website: '', // website = honeypot
})

const form = reactive(empty())
const status = ref<Status>('idle')
const errorMessage = ref('')

async function onSubmit() {
  if (status.value === 'sending') return
  status.value = 'sending'
  errorMessage.value = ''
  try {
    await $fetch('/api/contact', { method: 'POST', body: { ...form } })
    Object.assign(form, empty())
    status.value = 'success'
  }
  catch (err: any) {
    errorMessage.value = err?.data?.message
      || 'Ihre Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns an: 040 89 72 85 99.'
    status.value = 'error'
  }
}

const inputClass = 'min-h-[48px] w-full px-3.5 py-2.5 lg:px-4 lg:py-3 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none'
const labelClass = 'flex flex-col gap-1.5 lg:gap-2'
const labelText = 'font-label text-label-md text-on-surface'
</script>

<template>
  <!-- 9. TERMIN ANFRAGEN (contact form + phone callout) -->
  <section id="termin-anfragen" class="px-4 py-section-sm lg:px-0 lg:py-section-lg bg-surface">
    <div class="grid grid-cols-1 gap-6 lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:grid-cols-12 lg:gap-x-10 lg:items-start">
      <div class="flex flex-col gap-2 lg:col-span-7">
        <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Termin anfragen
        </h2>
        <p class="font-body text-body-md text-on-surface-muted">
          <span class="lg:hidden">Schreiben Sie uns Ihr Anliegen oder rufen Sie direkt an.</span>
          <span class="hidden lg:inline">Schildern Sie uns kurz Ihr Anliegen – wir melden uns zeitnah telefonisch oder per E-Mail zur Terminbestätigung.</span>
        </p>
      </div>

      <SiteCallBand class="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2" />

      <form
        class="relative flex flex-col gap-4 lg:gap-5 p-4 lg:p-6 rounded-md bg-surface-container border border-outline lg:col-span-7"
        @submit.prevent="onSubmit"
      >
        <div class="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-x-4 lg:gap-y-5">
          <label :class="labelClass">
            <span :class="labelText">Name *</span>
            <input v-model.trim="form.name" type="text" name="name" required maxlength="100" autocomplete="name" placeholder="Vor- und Nachname" :class="inputClass">
          </label>

          <label :class="labelClass">
            <span :class="labelText">Telefon *</span>
            <input v-model.trim="form.telefon" type="tel" name="telefon" inputmode="tel" required maxlength="40" autocomplete="tel" placeholder="040 ..." :class="inputClass">
          </label>

          <label :class="labelClass">
            <span :class="labelText">E-Mail</span>
            <input v-model.trim="form.email" type="email" name="email" inputmode="email" maxlength="200" autocomplete="email" placeholder="name@beispiel.de" :class="inputClass">
          </label>

          <label :class="labelClass">
            <span :class="labelText">Fahrzeug (Marke, Modell, Baujahr)</span>
            <input v-model.trim="form.fahrzeug" type="text" name="fahrzeug" maxlength="150" placeholder="z. B. VW Golf 7, 2016" :class="inputClass">
          </label>

          <label :class="labelClass">
            <span :class="labelText">Kennzeichen (optional)</span>
            <input v-model.trim="form.kennzeichen" type="text" name="kennzeichen" maxlength="20" placeholder="z. B. HH AB 1234" :class="inputClass">
          </label>

          <!-- On mobile the design places "Wunschtermin" after the message field. -->
          <label :class="labelClass" class="order-1 lg:order-none">
            <span :class="labelText">Wunschtermin (optional)</span>
            <input v-model.trim="form.wunschtermin" type="text" name="wunschtermin" maxlength="100" placeholder="z. B. Donnerstag vormittags" :class="inputClass">
          </label>

          <label :class="labelClass" class="lg:col-span-2">
            <span :class="labelText">Was soll gemacht werden? *</span>
            <textarea
              v-model.trim="form.anliegen"
              name="anliegen"
              rows="4"
              required
              maxlength="3000"
              placeholder="Kurze Beschreibung (z. B. Inspektion fällig, Bremsen quietschen, HU/AU-Vorbereitung)"
              :class="inputClass"
            />
          </label>
        </div>

        <!-- Honeypot: invisible to people, bots tend to fill it in -->
        <div class="hp-field" aria-hidden="true">
          <label>Website<input v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off"></label>
        </div>

        <label class="flex items-start gap-3 min-h-[48px] py-1 cursor-pointer">
          <input v-model="form.datenschutz" type="checkbox" name="datenschutz" required class="mt-1 w-5 h-5 rounded-sm border-outline-strong text-graphite focus:ring-graphite shrink-0">
          <span class="font-body text-body-md text-on-surface-muted">
            Ich habe die <NuxtLink to="/datenschutz" class="underline text-on-surface hover:text-safety-orange-hover">Datenschutzerklärung</NuxtLink> gelesen und stimme der Verarbeitung meiner Daten zu.
          </span>
        </label>

        <button
          type="submit"
          :disabled="status === 'sending'"
          class="inline-flex items-center justify-center gap-2 min-h-[48px] w-full lg:w-auto lg:self-start px-5 lg:px-6 py-3 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change disabled:opacity-70 disabled:cursor-wait"
        >
          <span class="font-label text-label-lg">{{ status === 'sending' ? 'Wird gesendet …' : 'Anfrage senden' }}</span>
        </button>

        <div aria-live="polite" class="empty:hidden">
          <div v-if="status === 'success'" class="p-4 rounded-sm bg-success text-on-success font-body text-body-md" role="status">
            Vielen Dank! Ihre Terminanfrage wurde entgegengenommen. Wir melden uns kurzfristig bei Ihnen.
          </div>
          <div v-else-if="status === 'error'" class="p-4 rounded-sm bg-error text-on-error font-body text-body-md" role="alert">
            {{ errorMessage }}
          </div>
        </div>
      </form>
    </div>
  </section>
</template>
