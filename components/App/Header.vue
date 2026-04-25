<template>
  <div class="section-shell">
    <p class="eyebrow mb-3">Selected Work</p>
    <h1 class="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
      {{ title }}
    </h1>
    <p class="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
      {{ description }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});
</script>
