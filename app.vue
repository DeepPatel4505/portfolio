<template>
  <div class="relative min-h-screen overflow-x-clip">
    <NuxtLoadingIndicator color="#0f766e" />

    <div
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(120,120,120,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,120,120,0.08)_1px,transparent_1px)] bg-[size:28px_28px] opacity-30"
    />

    <AppNavbar />

    <main class="relative z-10 pt-24 pb-14 md:pb-20">
      <UContainer class="max-w-5xl">
        <NuxtPage />
      </UContainer>
    </main>

    <AppFooter />
    <AppBackToTop />
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.22s ease;
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
</style>
