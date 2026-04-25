<template>
  <section class="section-shell">
    <div class="flex items-end justify-between gap-4 mb-6">
      <div>
        <p class="eyebrow">Projects</p>
        <h2 class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mt-2">Featured Work</h2>
      </div>
      <UButton
        label="View All"
        to="/projects"
        variant="ghost"
        color="gray"
        class="rounded-full border border-gray-200 dark:border-gray-700"
      />
    </div>

    <div class="space-y-4">
      <div
        v-for="(project, id) in projects"
        :key="id"
        @click.stop="navigateToProject(project.name)"
      >
        <AppProjectCard :project="project" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
const { data: projects } = await useAsyncData("projects-home", () =>
  queryContent("/projects").limit(3).find()
);

const router = useRouter();

function navigateToProject(projectName: string) {
  const projectId = projectName.toLowerCase().replace(/\s+/g, "-");
  router.push({
    path: "/projects",
    query: { expand: projectId },
    hash: `#${projectId}`
  });
}
</script>
