<template>
  <div>
    <a href="#inhalt" class="skip-link">Zum Inhalt springen</a>
    <SiteHeader />
    <main id="inhalt">
      <slot />
    </main>
    <SiteFooter />
    <SiteMobileBar />
  </div>
</template>
