<script setup lang="ts">
// Inline SVG replacement for the Material Symbols icon font (self-hosted, no CDN).
import { icons } from '~/utils/icons'

const props = defineProps<{ name: string }>()
const body = computed(() => icons[props.name] ?? '')
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -- trusted, generated at build time -->
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" v-html="body" />
</template>
