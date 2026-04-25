<template>
  <main class="min-h-screen space-y-6 md:space-y-8">
    <Analytics />
    <HomeIntro />

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 h-full flex flex-col gap-6">
        <a
          href="https://www.charusat.ac.in/"
          target="_blank"
          rel="noopener"
          class="section-shell relative overflow-hidden flex items-center gap-5 sm:gap-6 hover:border-teal-300 dark:hover:border-teal-500 transition-all duration-300 group"
        >
          <div class="absolute inset-0 bg-gradient-to-r from-teal-50/50 to-transparent dark:from-teal-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div class="bg-teal-50 dark:bg-teal-900/30 p-3 sm:p-4 rounded-2xl text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform duration-300 shrink-0 relative z-10">
            <Icon name="mdi:school-outline" class="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <div class="flex-1 relative z-10">
            <p class="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 font-bold mb-1">Education</p>
            <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-gray-100">B.Tech in Computer Engineering</h3>
            <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-sm text-gray-600 dark:text-gray-300 mt-1">
              <span>CHARUSAT University</span>
              <span class="hidden sm:inline text-gray-300 dark:text-gray-700">•</span>
              <span>2023 - 2027</span>
              <span class="hidden sm:inline text-gray-300 dark:text-gray-700">•</span>
              <span class="font-medium text-teal-700 dark:text-teal-400">CGPA 9.68</span>
            </div>
          </div>
          <Icon name="mdi:arrow-right" class="w-5 h-5 text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
        </a>

        <HomeSocialLinks class="flex-1" />
      </div>
      <div class="section-shell flex flex-col justify-between">
        <div>
          <p class="eyebrow">Available for</p>
          <h2 class="mt-3 text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Freelance and product builds
          </h2>
          <p class="mt-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            I build robust full-stack systems with clean architecture, fast performance,
            and production-ready delivery.
          </p>
        </div>
        <a
          v-if="socialLinkedin"
          :href="socialLinkedin"
          target="_blank"
          rel="noopener"
          class="mt-5 inline-flex items-center justify-center px-5 py-3 rounded-full bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 transition-colors"
        >
          <Icon name="simple-icons:linkedin" class="w-4 h-4 mr-2" />
          Let us connect
        </a>
      </div>
    </div>

    <HomeFeaturedProjects />
  </main>
</template>

<script setup>
import { Analytics } from "@vercel/analytics/nuxt";

const { public: publicConfig } = useRuntimeConfig();
const socialLinkedin = publicConfig.socialLinkedin;
</script>
