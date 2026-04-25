<template>
  <div></div>
</template>

<script setup>
const { public: publicConfig } = useRuntimeConfig();

// Redirect to the PDF file
onMounted(() => {
  window.location.href = publicConfig.resumeUrl || publicConfig.resumePath;
});
</script>
