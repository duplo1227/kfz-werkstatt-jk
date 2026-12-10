<script setup lang="ts">
import { faq } from '~/data/faq'

const open = ref<boolean[]>(faq.map(() => false))
const toggle = (i: number) => { open.value[i] = !open.value[i] }
</script>

<template>
  <!-- 7. FAQ (questions/answers: data/faq.ts – also used for FAQPage JSON-LD) -->
  <section id="faq" class="section-faq">
    <div class="faq-bg-wrap">
      <!-- DEMO image – replace -->
      <NuxtImg
        src="/images/faq-hebebuehne.jpg"
        alt=""
        class="faq-bg-img"
        width="1440"
        height="690"
        sizes="xs:300vw sm:200vw md:150vw lg:100vw xl:100vw xxl:100vw"
        format="webp"
        loading="lazy"
      />
    </div>

    <div class="container faq-grid">
      <h2 class="faq-heading">Häufige Fragen</h2>

      <div class="faq-list">
        <div v-for="(item, i) in faq" :key="item.question" class="faq-item" :class="{ 'is-open': open[i] }">
          <h3 class="faq-question">
          <button
            :id="`faq-q-${i}`"
            type="button"
            class="faq-trigger"
            :aria-expanded="open[i] ? 'true' : 'false'"
            :aria-controls="`faq-a-${i}`"
            @click="toggle(i)"
          >
            <span>{{ item.question }}</span>
            <span class="faq-plus" aria-hidden="true">+</span>
          </button>
          </h3>
          <div :id="`faq-a-${i}`" class="faq-panel" role="region" :aria-labelledby="`faq-q-${i}`" :inert="!open[i]">
            <div class="faq-panel-inner">
              <p class="faq-answer">{{ item.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
