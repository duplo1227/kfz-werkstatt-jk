<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <section class="section-legal">
    <div class="container">
      <article class="legal">
        <h1>{{ title }}</h1>
        <slot />
      </article>
    </div>
  </section>
</template>
