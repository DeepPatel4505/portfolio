<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-white/40 dark:bg-[#111111]/40 backdrop-blur-lg border-b border-gray-200/80 dark:border-gray-800/80">
    <UContainer class="max-w-5xl">
      <div class="px-4 sm:px-5 h-16 flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-2.5 min-w-0">
          <span class="truncate text-base font-semibold text-gray-900 dark:text-gray-100">
            {{ profileShortName }}
          </span>
        </NuxtLink>

        <nav class="flex items-center gap-2">
          <NuxtLink
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            :class="[
              'px-3 py-1.5 rounded-full text-sm transition-colors',
              route.path === item.path
                ? 'bg-teal-700 text-white'
                : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white',
            ]"
          >
            {{ item.name }}
          </NuxtLink>

          <div class="pl-1">
            <AppThemeToggle />
          </div>
        </nav>
      </div>
    </UContainer>
  </header>
</template>

<script setup>
const route = useRoute();
const { public: publicConfig } = useRuntimeConfig();

const profileShortName = publicConfig.profileShortName;

const navItems = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
];
</script>
