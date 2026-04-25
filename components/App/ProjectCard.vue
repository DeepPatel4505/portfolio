<template>
  <div
    :id="project.name.toLowerCase().replace(/\s+/g, '-')"
    class="group flex flex-col gap-4 p-6 rounded-2xl border border-gray-200/50 dark:border-gray-700/50 bg-white/60 dark:bg-gray-800/90 backdrop-blur-md transition-all duration-300 hover:border-teal-400/60 dark:hover:border-teal-500/60 hover:shadow-sm"
    :class="{ 'cursor-pointer': !isHomePage }"
    @click="!isHomePage && handleClick()"
  >


    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <Icon
          :name="project.icon || 'mdi:folder-outline'"
          class="w-7 h-7 text-primary-500"
        />
        <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
          {{ project.name }}
        </h3>
      </div>
      <div class="flex items-center gap-2">
        <span
          v-for="tag in metadataTags"
          :key="tag"
          :class="[
            'px-2 py-1 text-xs font-medium rounded-full',
            tag === project.status && project.status === 'Live'
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
          ]"
        >
          {{ tag }}
        </span>
        <template v-if="project.url && project.url !== '#'">
          <a
            :href="project.url"
            target="_blank"
            rel="noopener"
            class="text-gray-500 hover:text-primary-500 transition-colors"
            @click.stop
          >
            <Icon name="mdi:web" class="w-6 h-6" />
          </a>
        </template>
        <template v-if="normalizedGithubLinks.length">
          <a
            v-for="link in normalizedGithubLinks"
            :key="link.url"
            :href="link.url"
            target="_blank"
            rel="noopener"
            class="text-gray-500 hover:text-primary-500 transition-colors"
            :title="link.label"
            @click.stop
          >
            <Icon name="simple-icons:github" class="w-6 h-6" />
          </a>
        </template>
        <Icon
          v-if="!isHomePage"
          :name="isExpanded ? 'mdi:chevron-up' : 'mdi:chevron-down'"
          class="w-5 h-5 text-gray-400 transition-transform duration-300"
          :class="{ 'transform rotate-180': isExpanded }"
        />
      </div>
    </div>

    <p class="text-gray-600 dark:text-gray-300 text-sm leading-relaxed" style="font-family: 'Source Sans 3', 'Segoe UI', sans-serif">
      {{ isExpanded ? (project.description || project.shortDescription) : collapsedSummary }}
    </p>

    <!-- Always visible tech stack -->
    <div v-if="flatTechStack.length" class="flex flex-wrap gap-2 pt-1">
      <span
        v-for="tech in flatTechStack"
        :key="tech"
        class="flex items-center gap-1 bg-gray-100/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60 px-2.5 py-1 rounded text-xs text-gray-700 dark:text-gray-300 font-medium"
      >
        <Icon :name="iconForTech(tech)" class="w-3.5 h-3.5" />
        {{ tech }}
      </span>
    </div>

    <div v-if="!isHomePage" class="text-xs text-gray-500 dark:text-gray-400">
      {{ isExpanded ? "Click to collapse" : "Click to expand" }}
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <div v-if="isExpanded" class="mt-4 space-y-4">


        <div v-if="impactBadges.length" class="flex flex-wrap gap-2">
          <span
            v-for="badge in impactBadges"
            :key="badge"
            class="px-2.5 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200"
          >
            {{ badge }}
          </span>
        </div>







        <h4 class="text-sm font-semibold text-gray-700 dark:text-gray-300">Features</h4>
        <ul class="space-y-1">
          <li
            v-for="feature in project.features"
            :key="feature"
            class="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
          >
            <Icon
              name="mdi:check-circle-outline"
              class="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0"
            />
            <span>{{ feature }}</span>
          </li>
        </ul>

        <div v-if="proofLinks.length" class="flex flex-wrap gap-3 pt-1">
          <a
            v-for="link in proofLinks"
            :key="link.label"
            :href="link.url"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-1 text-sm text-primary-500 hover:text-primary-600 transition-colors"
            @click.stop
          >
            <Icon :name="link.icon" class="w-4 h-4" />
            {{ link.label }}
          </a>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
  to: {
    type: String,
    default: null,
  },
  isPreExpanded: {
    type: Boolean,
    default: false,
  },
});

const route = useRoute();
const router = useRouter();
const isHomePage = computed(() => route.path === "/");
const isExpanded = ref(props.isPreExpanded);

const normalizedGithubLinks = computed(() => getGithubLinks(props.project.github));
const impactBadges = computed(() => props.project.highlights || []);
const summaryBullets = computed(() => props.project.summaryBullets || []);
const collapsedSummary = computed(() => makeBriefSummary(props.project));
const metadataTags = computed(() => {
  const tags = [props.project.status].filter(Boolean);
  if (Array.isArray(props.project.metaTags)) {
    tags.push(...props.project.metaTags);
  }
  return tags.filter(tag => !["Solo", "Team"].includes(tag));
});
const groupedTechStack = computed(() => {
  const groups = props.project.techGroups;
  if (!groups || typeof groups !== "object") {
    return [];
  }

  return Object.entries(groups)
    .filter(([, items]) => Array.isArray(items) && items.length)
    .map(([label, items]) => ({ label, items }));
});

const flatTechStack = computed(() => {
  if (Array.isArray(props.project.techStack) && props.project.techStack.length) {
    return props.project.techStack;
  }
  const groups = props.project.techGroups;
  if (groups && typeof groups === "object") {
    return Object.values(groups).flat();
  }
  return [];
});
const proofLinks = computed(() => getProofLinks(props.project));

function handleClick() {
  isExpanded.value = !isExpanded.value;
  // Update URL query when expanding/collapsing
  const projectId = props.project.name.toLowerCase().replace(/\s+/g, "-");
  if (isExpanded.value) {
    router.push({ query: { ...route.query, expand: projectId } });
  } else {
    const query = { ...route.query };
    delete query.expand;
    router.push({ query });
  }
}

// Watch for changes in isPreExpanded prop
watch(
  () => props.isPreExpanded,
  (newValue) => {
    isExpanded.value = newValue;
  }
);

// Map tech names to icon names
function iconForTech(tech) {
  const map = {
    "React.js": "simple-icons:react",
    "Node.js": "simple-icons:nodedotjs",
    "Express.js": "simple-icons:express",
    MongoDB: "simple-icons:mongodb",
    PostgreSQL: "simple-icons:postgresql",
    MySQL: "simple-icons:mysql",
    EJS: "simple-icons:ejs",
    TailwindCSS: "simple-icons:tailwindcss",
    Prisma: "simple-icons:prisma",
    "Prisma ORM": "simple-icons:prisma",
    Sequelize: "simple-icons:sequelize",
    "REST APIs": "mdi:api",
    "Socket.IO": "simple-icons:socketdotio",
    Docker: "simple-icons:docker",
    "Next.js": "simple-icons:nextdotjs",
    FastAPI: "simple-icons:fastapi",
    Supabase: "simple-icons:supabase",
    pgvector: "mdi:database-search",
    "Deepgram API": "mdi:microphone-message",
    "Cohere API": "mdi:vector-polyline",
    "Groq API": "mdi:brain",
    FFmpeg: "simple-icons:ffmpeg",
    SQL: "mdi:database",
    XGBoost: "mdi:chart-bell-curve-cumulative",
    "Random Forest": "mdi:forest",
    "Logistic Regression": "mdi:function-variant",
    "Voting Classifier": "mdi:vote",
    "Data Warehousing": "mdi:database-cog",
    "Star Schema": "mdi:star-four-points-outline",
    "NL to SQL": "mdi:translate",
    "Distributed Systems": "mdi:server-network",
    PHP: "simple-icons:php",
    Laravel: "simple-icons:laravel",
    "MVC Architecture": "mdi:sitemap",
    Python: "simple-icons:python",
    Java: "simple-icons:java",
    "C++": "simple-icons:cplusplus",
    C: "simple-icons:c",
    HTML5: "simple-icons:html5",
    CSS3: "simple-icons:css3",
  };
  return map[tech] || "mdi:code-tags";
}

function getGithubLinks(github) {
  if (!github) {
    return [];
  }

  if (typeof github === "string") {
    if (github === "#") {
      return [];
    }
    return [{ label: "GitHub", url: github }];
  }

  return Object.entries(github)
    .filter(([, url]) => Boolean(url) && url !== "#")
    .map(([label, url]) => ({
      label: label.charAt(0).toUpperCase() + label.slice(1),
      url,
    }));
}

function getProofLinks(project) {
  const proof = project.proof || {};
  const links = [];

  const isValid = (val) => val && typeof val === "string" && val.trim() !== "" && val !== "#" && val.trim().toLowerCase() !== "n/a";

  if (isValid(project.url)) {
    links.push({ label: "Live Demo", url: project.url, icon: "mdi:web" });
  }
  if (isValid(proof.liveDemo)) {
    links.push({ label: "Live Demo", url: proof.liveDemo, icon: "mdi:web" });
  }
  if (isValid(proof.caseStudy)) {
    links.push({ label: "Case Study", url: proof.caseStudy, icon: "mdi:file-document-outline" });
  }
  if (isValid(proof.demoVideo)) {
    links.push({ label: "Demo Video", url: proof.demoVideo, icon: "mdi:play-circle-outline" });
  }

  return links;
}

function makeBriefSummary(project) {
  return project.shortDescription || project.description || "";
}
</script>
