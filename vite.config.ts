import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      devOptions: { enabled: false }, // keep dev server fast; SW only in prod build
      includeAssets: ["favicon.ico", "favicon.svg"],
      manifest: {
        name: "DesignFlow Studio",
        short_name: "DesignFlow",
        description:
          "Platform desain dwimoda — visual + DSL — untuk slide, UI/UX, dan grafis.",
        theme_color: "#6366f1",
        background_color: "#0f172a",
        display: "standalone",
        orientation: "landscape",
        start_url: "/",
        icons: [
          {
            src: "favicon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        // Allow large JS chunks (the main bundle exceeds vite-plugin-pwa's 2 MB
        // default limit). Set to 5 MB so the app works fully offline.
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        // Cache all build assets — JS, CSS, fonts, images
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
        // Runtime caching for Google Fonts (CDN)
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-stylesheets",
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-webfonts",
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /^https:\/\/images\.unsplash\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "unsplash-images",
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 7 },
            },
          },
        ],
      },
    }),
  ],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("pptxgenjs") || id.includes("jszip")) return "vendor-pptx";
            if (id.includes("jspdf")) return "vendor-pdf";
            if (id.includes("html2canvas") || id.includes("html-to-image")) return "vendor-canvas";
            if (id.includes("lucide-react")) return "vendor-icons";
            if (id.includes("react-dom") || id.includes("/react/")) return "vendor-react";
          }
          if (id.includes("src/templates/")) return "app-templates";
        },
      },
    },
  },
});
