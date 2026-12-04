// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://chk99.cloud",

  output: "static",

  markdown: {
    shikiConfig: {
      // 라이트·다크 테마별 코드 하이라이팅 (다크 전환은 global.css)
      themes: {
        light: "github-light",
        dark: "github-dark"
      }
    }
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    mdx(),
    sitemap()
  ]
});
