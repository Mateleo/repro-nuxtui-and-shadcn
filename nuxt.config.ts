import tailwindcss from "@tailwindcss/vite";
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules: ["@nuxt/fonts", "@nuxt/ui", "shadcn-nuxt"],
  devtools: { enabled: true },
  css: ["./app/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },
  shadcn: {
    prefix: "Sh",
    componentDir: [
      "@/components/shadcn",
      // AI elements
      {
        path: "@/components/ai-elements",
        prefix: "Ai",
      },
    ],
  },
});
