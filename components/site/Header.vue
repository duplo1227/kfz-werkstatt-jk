<script setup lang="ts">
import { business } from '~/data/business'

const link = useHomeLink()
const nav = [
  { id: 'leistungen', label: 'Leistungen' },
  { id: 'warum-wir', label: 'Warum wir' },
  { id: 'ablauf', label: 'Ablauf' },
  { id: 'bewertungen', label: 'Bewertungen' },
  { id: 'faq', label: 'FAQ' },
]

// Burger menu (< 768px): dropdown under the header. Closes on link click, outside tap,
// Escape and when the viewport grows to desktop. Page scroll is locked while open.
const menuOpen = ref(false)
const header = ref<HTMLElement | null>(null)
const toggleBtn = ref<HTMLButtonElement | null>(null)

function closeMenu(returnFocus = false) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (returnFocus) toggleBtn.value?.focus()
}

// Outside TAP closes (click – a swipe never fires click, so swiping can't close-and-scroll)
function onOutsideClick(e: MouseEvent) {
  // composedPath(): the burger icon is swapped during the click, so e.target may already be detached
  if (menuOpen.value && header.value && !e.composedPath().includes(header.value)) closeMenu()
}
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeMenu(true)
}
// Scroll lock: html{overflow:hidden} (CSS) plus cancelling touch/wheel scrolling (older iOS ignores overflow)
function blockScroll(e: Event) {
  if (menuOpen.value) e.preventDefault()
}

let mq: MediaQueryList | null = null
const onMq = (e: MediaQueryListEvent) => { if (e.matches) closeMenu() }

watch(menuOpen, (open) => {
  document.documentElement.classList.toggle('menu-open', open)
})

onMounted(() => {
  document.addEventListener('click', onOutsideClick)
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('touchmove', blockScroll, { passive: false })
  document.addEventListener('wheel', blockScroll, { passive: false })
  mq = window.matchMedia('(min-width: 768px)')
  mq.addEventListener('change', onMq)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onOutsideClick)
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('touchmove', blockScroll)
  document.removeEventListener('wheel', blockScroll)
  mq?.removeEventListener('change', onMq)
  document.documentElement.classList.remove('menu-open')
})
</script>

<template>
  <!-- 1. HEADER (sticky) -->
  <header ref="header" class="site-header">
    <div class="container header-inner">
      <div class="header-brand-group">
        <a :href="link('hero')" class="brand-name" @click="closeMenu()">
          <span>Kfz-Werkstatt</span>
          <span>Janusz Kotlowski</span>
        </a>
        <a :href="business.phoneHref" class="header-phone" :aria-label="`Telefonnummer ${business.phoneDisplay} anrufen`">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span class="header-phone-number">{{ business.phoneDisplay }}</span>
        </a>
      </div>

      <button
        ref="toggleBtn"
        type="button"
        class="menu-toggle"
        :aria-expanded="menuOpen ? 'true' : 'false'"
        aria-controls="hauptnavigation"
        :aria-label="menuOpen ? 'Menü schließen' : 'Menü öffnen'"
        @click="menuOpen = !menuOpen"
      >
        <svg v-if="!menuOpen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      </button>

      <nav id="hauptnavigation" class="header-nav" :class="{ 'is-open': menuOpen }" aria-label="Hauptnavigation">
        <a v-for="item in nav" :key="item.id" :href="link(item.id)" @click="closeMenu()">{{ item.label }}</a>
      </nav>

      <a :href="link('termin')" class="btn btn-dark header-cta">Termin anfragen</a>
    </div>
  </header>
  <!-- Backdrop below the header while the mobile menu is open (tap = close) -->
  <div v-if="menuOpen" class="menu-backdrop" aria-hidden="true" />
</template>
