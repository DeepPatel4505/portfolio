<template>
  <section class="section-shell h-full flex flex-col justify-center space-y-6">
    <div class="flex items-center justify-between gap-4">
      <h2 class="text-lg font-semibold tracking-tight text-gray-900 dark:text-gray-100">
        Connect
      </h2>
    </div>

    <div class="flex flex-wrap gap-3">
      <a
        v-for="link in socialLinks"
        :key="link.name"
        :href="link.url"
        :target="link.external ? '_blank' : '_self'"
        rel="noopener noreferrer"
        class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-medium bg-white dark:bg-[#18181b] text-gray-700 dark:text-gray-200 border border-gray-200/60 dark:border-gray-800/80 hover:-translate-y-0.5 hover:shadow-md hover:border-teal-400/50 dark:hover:border-teal-500/50 transition-all duration-300"
      >
        <Icon :name="link.icon" class="w-4 h-4" :class="link.color" />
        {{ link.name }}
      </a>
    </div>
  </section>
</template>

<script lang="ts" setup>
const { public: publicConfig } = useRuntimeConfig();

const socialLinks = computed(() => {
  const links = [
    {
      name: "LinkedIn",
      url: publicConfig.socialLinkedin,
      icon: "simple-icons:linkedin",
      color: "text-[#0A66C2]",
      external: true,
    },
    {
      name: "GitHub",
      url: publicConfig.socialGithub,
      icon: "simple-icons:github",
      color: "text-gray-800 dark:text-white",
      external: true,
    },
    {
      name: "Email",
      url: publicConfig.contactEmail ? `mailto:${publicConfig.contactEmail}` : "",
      icon: "mdi:email-outline",
      color: "text-gray-600 dark:text-gray-400",
      external: false,
    },
    {
      name: "Call",
      url: publicConfig.contactPhone ? `tel:${publicConfig.contactPhone}` : "",
      icon: "mdi:phone-outline",
      color: "text-teal-600 dark:text-teal-400",
      external: false,
    },
    {
      name: "LeetCode",
      url: publicConfig.socialLeetcode,
      icon: "simple-icons:leetcode",
      color: "text-[#FFA116]",
      external: true,
    },
  ];

  return links.filter((link) => Boolean(link.url));
});
</script>
