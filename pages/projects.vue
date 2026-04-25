<template>
  <main class="min-h-screen space-y-6">
    <AppHeader title="Projects" :description="description" />
    <div class="space-y-4 pb-6">
      <AppProjectCard
        v-for="(project, id) in projects"
        :key="id"
        :project="project"
        :is-pre-expanded="isProjectExpanded(project.name)"
      />
    </div>
  </main>
</template>

<script setup>
const { public: publicConfig } = useRuntimeConfig();

const description =
  "A curated set of projects across full-stack systems, applied AI, and production-focused engineering work.";
useSeoMeta({
  title: publicConfig.siteOwnerName,
  description,
});

const route = useRoute();
const { data: projects } = await useAsyncData("projects-all", () =>
  queryContent("/projects").find()
);

function isProjectExpanded(projectName) {
  const projectId = projectName.toLowerCase().replace(/\s+/g, "-");
  return route.query.expand === projectId;
}
</script>
