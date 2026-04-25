const siteName = process.env.NUXT_PUBLIC_SITE_NAME || "Portfolio";
const siteOwnerName = process.env.NUXT_PUBLIC_SITE_OWNER_NAME || "Portfolio Owner";
const siteDescription =
  process.env.NUXT_PUBLIC_SITE_DESCRIPTION ||
  "Portfolio website built with Nuxt 3.";
const siteOgImage = process.env.NUXT_PUBLIC_SITE_OG_IMAGE || "/og-image.png";
const siteThemeColor = process.env.NUXT_PUBLIC_SITE_THEME_COLOR || "#14b8a6";
const isProduction = process.env.NODE_ENV === "production";

export default defineNuxtConfig({
  devtools: { enabled: !isProduction },
  modules: [
    "@nuxt/ui",
    "nuxt-icon",
    "@nuxtjs/google-fonts",
    "@nuxtjs/fontaine",
    "@nuxt/image",
    "@nuxt/content",
    ...(!isProduction ? ["@nuxthq/studio"] : []),
    "@vueuse/nuxt",
    "@vite-pwa/nuxt",
  ],
  ui: {
    icons: ["heroicons", "lucide", "simple-icons", "mdi"],
  },
  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      htmlAttrs: {
        lang: "en",
        class: "h-full",
      },
      bodyAttrs: {
        class: "antialiased bg-gray-50 dark:bg-black min-h-screen",
      },
      meta: [
        {
          name: "description",
          content: siteDescription,
        },
        { property: "og:title", content: siteName },
        {
          property: "og:description",
          content: siteDescription,
        },
        {
          property: "og:image",
          content: siteOgImage,
        },
        { property: "og:type", content: "website" },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
    },
  },
  runtimeConfig: {
    public: {
      siteName,
      siteOwnerName,
      siteDescription,
      siteOgImage,
      siteThemeColor,
      profileShortName: process.env.NUXT_PUBLIC_PROFILE_SHORT_NAME || "Your Name",
      profileRole:
        process.env.NUXT_PUBLIC_PROFILE_ROLE ||
        "Software Engineer crafting scalable systems.",
      profileBio:
        process.env.NUXT_PUBLIC_PROFILE_BIO ||
        "Focused on clean architecture, efficient design, and reliable delivery.",
      profileImageSrc: process.env.NUXT_PUBLIC_PROFILE_IMAGE_SRC || "/profile.png",
      resumeUrl: process.env.NUXT_PUBLIC_RESUME_URL || "",
      resumePath: process.env.NUXT_PUBLIC_RESUME_PATH || "/resume.pdf",
      contactEmail: process.env.NUXT_PUBLIC_CONTACT_EMAIL || "",
      contactPhone: process.env.NUXT_PUBLIC_CONTACT_PHONE || "",
      socialLinkedin: process.env.NUXT_PUBLIC_SOCIAL_LINKEDIN || "",
      socialGithub: process.env.NUXT_PUBLIC_SOCIAL_GITHUB || "",
      socialLeetcode: process.env.NUXT_PUBLIC_SOCIAL_LEETCODE || "",
    },
  },
  content: {
    highlight: {
      theme: "github-dark",
    },
  },
  googleFonts: {
    display: "swap",
    families: {
      "Space Grotesk": [400, 500, 600, 700],
      "Source Sans 3": [400, 500, 600],
    },
  },
  pwa: {
    registerType: "autoUpdate",
    manifest: {
      name: siteName,
      short_name: "Portfolio",
      description: siteDescription,
      theme_color: siteThemeColor,
      background_color: "#ffffff",
      display: "standalone",
      icons: [
        {
          src: "/icon-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/icon-512x512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    },
    workbox: {
      navigateFallback: "/",
      globPatterns: ["**/*.{js,css,html,png,svg,ico}"],
      runtimeCaching: [
        {
          urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
          handler: "CacheFirst",
          options: {
            cacheName: "google-fonts-cache",
            expiration: {
              maxEntries: 10,
              maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
            },
            cacheableResponse: {
              statuses: [0, 200],
            },
          },
        },
        {
          urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
          handler: "CacheFirst",
          options: {
            cacheName: "gstatic-fonts-cache",
            expiration: {
              maxEntries: 10,
              maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
            },
            cacheableResponse: {
              statuses: [0, 200],
            },
          },
        },
      ],
    },
  },
});
