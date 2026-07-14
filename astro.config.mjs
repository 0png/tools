// @ts-check
import { fileURLToPath } from "node:url";
import cloudflare from "@astrojs/cloudflare";
import { defineConfig } from "astro/config";

export default defineConfig({
  adapter: cloudflare({
    imageService: "compile",
  }),
  output: "server",
  site: process.env.PUBLIC_SITE_URL ?? "https://tools.0png.dev",
  trailingSlash: "ignore",
  vite: {
    ssr: {
      optimizeDeps: {
        include: [],
        noDiscovery: true,
      },
    },
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
});
