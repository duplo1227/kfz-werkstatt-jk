<template>
  <div class="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col pb-20 lg:pb-0">
    <a href="#top" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-3 focus:rounded-sm focus:bg-safety-orange focus:text-on-safety-orange font-label text-label-lg">Zum Inhalt springen</a>
    <SiteHeader />
    <main id="top" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
    <SiteMobileBar />
  </div>
</template>
