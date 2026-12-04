/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// Deployed to GitHub Pages under /awesome-gis/
export default defineConfig({
  base: "/awesome-gis/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      // The light player has no expression engine (no eval) and is much smaller.
      "lottie-web": "lottie-web/build/player/lottie_light",
      // lottie-react's "browser" field points at a UMD build that breaks React.lazy.
      "lottie-react": "lottie-react/build/index.es.js",
    },
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("recharts") || id.includes("d3-")) return "charts";
          if (id.includes("@turf")) return "turf";
          if (id.includes("lottie")) return "lottie";
          if (id.includes("leaflet")) return "leaflet";
          return "vendor";
        },
      },
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
