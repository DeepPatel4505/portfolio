<template>
  <section class="section-shell space-y-6 mt-10">
    <div class="grid md:grid-cols-[1.6fr_1fr] gap-8 items-center">
      <div class="space-y-5">
        <h1 class="tracking-tight text-gray-900 dark:text-gray-100 font-bold flex flex-col gap-1 sm:gap-2">
          <span class="text-5xl md:text-6xl tracking-tighter">
            Hi, I'm <span class="text-teal-600 dark:text-teal-400">{{ profileShortName }}.</span>
          </span>
          <span class="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-500 dark:text-gray-400 leading-snug tracking-tight">
            {{ profileRole }}
          </span>
        </h1>
        <p class="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl" style="font-family: 'Source Sans 3', 'Segoe UI', sans-serif">
          {{ profileBio }}
        </p>
        <div class="pt-1">
          <UButton
            :to="resumePath"
            target="_blank"
            color="primary"
            variant="solid"
            class="rounded-full px-5 py-3"
          >
            <Icon name="mdi:eye-outline" class="w-4 h-4 mr-2" />
            View Resume
          </UButton>
        </div>
      </div>

      <div class="space-y-4 flex flex-col">
        <div class="relative w-full max-w-[360px] aspect-square mx-auto md:ml-auto md:mr-0 rounded-3xl bg-transparent overflow-hidden shadow-sm flex items-center justify-center">
          <img
            :src="profileImageSrc"
            :alt="profileShortName"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>

    <div class="border-y border-gray-200/60 dark:border-gray-800/60 py-6 text-center flex flex-col items-center">
      <div class="flex items-center gap-2 text-gray-900 dark:text-gray-100 mb-6">
        <Icon name="mdi:code-braces" class="w-5 h-5 opacity-80" />
        <h3 class="font-semibold text-lg">Tech Arsenal</h3>
      </div>
      <div class="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl">
        <span 
          v-for="skill in allSkills" 
          :key="skill.name"
          class="flex items-center gap-1.5 rounded-xl font-medium bg-white dark:bg-[#18181b] border hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 cursor-default"
          :class="[
            skill.large ? 'text-base px-4 py-2' : 'text-sm px-3 py-1.5',
            skill.subtle ? 'border-gray-100 dark:border-gray-800/40 text-gray-500 dark:text-gray-500 hover:border-gray-300 dark:hover:border-gray-600' : 'text-gray-700 dark:text-gray-200 border-gray-200/60 dark:border-gray-700/60 hover:border-teal-400/50 dark:hover:border-teal-500/50'
          ]"
        >
          <Icon :name="skill.icon" class="w-4 h-4" :class="skill.color" /> 
          {{ skill.name }}
        </span>
      </div>
    </div>
  </section>
</template>

<script setup>
const { public: publicConfig } = useRuntimeConfig();

const profileShortName = publicConfig.profileShortName;
const profileRole = publicConfig.profileRole;
const profileBio = publicConfig.profileBio;
const profileImageSrc = publicConfig.profileImageSrc;
const resumePath = publicConfig.resumeUrl || publicConfig.resumePath;

useSeoMeta({
  title: publicConfig.siteOwnerName,
  description: publicConfig.siteDescription,
});

const allSkills = [
  { name: "JavaScript", icon: "simple-icons:javascript", color: "text-[#F7DF1E]", large: true },
  { name: "Docker", icon: "simple-icons:docker", color: "text-[#2496ED]" },
  { name: "React.js", icon: "simple-icons:react", color: "text-[#61DAFB]", large: true },
  { name: "Express.js", icon: "simple-icons:express", color: "text-gray-800 dark:text-gray-200" },
  { name: "Python", icon: "simple-icons:python", color: "text-[#3776AB]", large: true },
  { name: "PostgreSQL", icon: "simple-icons:postgresql", color: "text-[#4169E1]" },
  { name: "TypeScript", icon: "simple-icons:typescript", color: "text-[#3178C6]", large: true },
  { name: "Next.js", icon: "simple-icons:nextdotjs", color: "text-gray-900 dark:text-white" },
  { name: "Git", icon: "simple-icons:git", color: "text-[#F05032]", subtle: true },
  { name: "MongoDB", icon: "simple-icons:mongodb", color: "text-[#47A248]" },
  { name: "HTML5", icon: "simple-icons:html5", color: "text-[#E34F26]", subtle: true },
  { name: "FastAPI", icon: "simple-icons:fastapi", color: "text-[#009688]" },
  { name: "Node.js", icon: "simple-icons:nodedotjs", color: "text-[#339933]", large: true },
  { name: "Socket.IO", icon: "simple-icons:socketdotio", color: "text-gray-800 dark:text-gray-200" },
  { name: "CSS3", icon: "simple-icons:css3", color: "text-[#1572B6]", subtle: true },
  { name: "C++", icon: "simple-icons:cplusplus", color: "text-[#00599C]" },
  { name: "DSA", icon: "mdi:graph-outline", color: "text-teal-600 dark:text-teal-400" },
  { name: "Prisma", icon: "simple-icons:prisma", color: "text-gray-800 dark:text-gray-200" },
  { name: "Supabase", icon: "simple-icons:supabase", color: "text-[#3ECF8E]" },
  { name: "MySQL", icon: "simple-icons:mysql", color: "text-[#4479A1]" },
  { name: "Sequelize", icon: "simple-icons:sequelize", color: "text-[#52B0E7]", subtle: true },
  { name: "C", icon: "simple-icons:c", color: "text-[#A8B9CC]", subtle: true },
  { name: "GitHub", icon: "simple-icons:github", color: "text-gray-800 dark:text-white", subtle: true },
  { name: "Postman", icon: "simple-icons:postman", color: "text-[#FF6C37]", subtle: true },
];
</script>
