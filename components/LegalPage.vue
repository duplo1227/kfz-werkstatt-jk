<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <section class="px-4 py-section-sm lg:px-0 lg:py-section-lg bg-surface">
    <article class="legal max-w-[760px] mx-auto lg:px-6 flex flex-col gap-6">
      <h1 class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">{{ title }}</h1>
      <slot />
    </article>
  </section>
</template>

<style scoped>
.legal :deep(h2) { @apply font-headline text-headline-md text-on-surface pt-4; }
.legal :deep(h3) { @apply font-body text-title-md text-on-surface; }
.legal :deep(p),
.legal :deep(li),
.legal :deep(address) { @apply font-body text-body-md text-on-surface-muted not-italic; }
.legal :deep(ul) { @apply list-disc pl-6 flex flex-col gap-1; }
.legal :deep(a) { @apply underline text-on-surface hover:text-safety-orange-hover; }
.legal :deep(.fill) { @apply bg-safety-orange-tint text-on-safety-orange-tint px-1 rounded-sm font-semibold; }
</style>
