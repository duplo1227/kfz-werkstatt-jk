<script setup lang="ts">
import { faq } from '~/data/faq'

// First question open by default, as in the design.
const open = ref<boolean[]>(faq.map((_, i) => i === 0))
const toggle = (i: number) => { open.value[i] = !open.value[i] }
</script>

<template>
  <!-- 7. FAQ (accordion) -->
  <section id="faq" class="px-4 py-section-sm lg:px-0 lg:py-section-lg bg-surface">
    <div class="flex flex-col gap-6 lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:grid lg:grid-cols-12 lg:gap-10">
      <div class="flex flex-col gap-3 lg:col-span-4">
        <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Häufige Fragen
        </h2>
        <p class="hidden lg:block font-body text-body-md text-on-surface-muted text-pretty">
          Kurze Antworten auf die wichtigsten Fragen rund um Termin, Garantie und Anfahrt.
        </p>
      </div>

      <div class="lg:col-span-8">
        <div class="flex flex-col gap-3">
          <div
            v-for="(item, i) in faq"
            :key="item.question"
            class="rounded-md bg-surface-container text-on-surface-container border border-outline"
          >
            <h3>
              <button
                :id="`faq-q-${i}`"
                type="button"
                :aria-expanded="open[i] ? 'true' : 'false'"
                :aria-controls="`faq-a-${i}`"
                class="w-full text-left flex items-center justify-between gap-3 lg:gap-4 min-h-[52px] lg:min-h-[56px] px-4 py-3 lg:px-5 lg:py-4 cursor-pointer select-none rounded-md lg:hover:bg-surface-container-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change"
                @click="toggle(i)"
              >
                <span class="font-body text-title-md text-on-surface-container">{{ item.question }}</span>
                <AppIcon
                  name="expand_more"
                  class="text-[24px] text-on-surface-muted transition-transform duration-accordion-toggle ease-accordion-toggle"
                  :class="{ 'rotate-180': open[i] }"
                />
              </button>
            </h3>
            <div
              v-show="open[i]"
              :id="`faq-a-${i}`"
              role="region"
              :aria-labelledby="`faq-q-${i}`"
              class="px-4 pb-4 lg:px-5 lg:pb-5 pt-2 border-t border-outline"
            >
              <p class="font-body text-body-md text-on-surface-muted text-pretty">{{ item.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
