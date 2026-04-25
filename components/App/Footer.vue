<template>
  <footer class="relative z-10 pb-10 pt-2">
    <UContainer class="max-w-5xl">
      <div
        class="surface-card px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm"
      >
        <p class="text-gray-700 dark:text-gray-300">
          © {{ currentYear }} {{ siteOwnerName }}
        </p>
        <div class="flex items-center gap-4 text-gray-500 dark:text-gray-400">
          <a
            v-for="link in footerLinks"
            :key="link.name"
            :href="link.href"
            :target="link.external ? '_blank' : '_self'"
            rel="noopener"
            class="hover:text-teal-600 transition-colors"
          >
            {{ link.name }}
          </a>
        </div>
      </div>
    </UContainer>
  </footer>
</template>

<script setup>
const { public: publicConfig } = useRuntimeConfig();

const currentYear = new Date().getFullYear();
const siteOwnerName = publicConfig.siteOwnerName;

const footerLinks = computed(() => {
  const links = [
    {
      name: "Email",
      href: publicConfig.contactEmail
        ? `mailto:${publicConfig.contactEmail}`
        : "",
      external: false,
    },
    {
      name: "GitHub",
      href: publicConfig.socialGithub,
      external: true,
    },
    {
      name: "LinkedIn",
      href: publicConfig.socialLinkedin,
      external: true,
    },
  ];

  return links.filter((link) => Boolean(link.href));
});
</script>
