import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const DEFAULT_SITE_URL = "https://wynxsol.pages.dev";

function getSiteUrl(): string {
  const raw = process.env.VITE_SITE_URL?.trim();
  return raw ? raw.replace(/\/+$/, "") : DEFAULT_SITE_URL;
}

function cloudflareSiteUrlPlugin(siteUrl: string): Plugin {
  let outDir = "";

  return {
    name: "wynx-cloudflare-site-url",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      if (siteUrl === DEFAULT_SITE_URL) return html;
      return html.replaceAll(DEFAULT_SITE_URL, siteUrl);
    },
    closeBundle() {
      if (siteUrl === DEFAULT_SITE_URL || !outDir) return;
      for (const file of ["robots.txt", "sitemap.xml"]) {
        const target = resolve(outDir, file);
        if (existsSync(target)) {
          const content = readFileSync(target, "utf8");
          writeFileSync(target, content.replaceAll(DEFAULT_SITE_URL, siteUrl), "utf8");
        }
      }
    },
  };
}

export default defineConfig(() => {
  const siteUrl = getSiteUrl();

  return {
    plugins: [react(), cloudflareSiteUrlPlugin(siteUrl)],
    build: {
      target: "es2020",
      cssCodeSplit: true,
      chunkSizeWarningLimit: 700,
      rollupOptions: {
        output: {
          manualChunks: {
            "vendor-three": ["three"],
            "vendor-motion": ["gsap", "lenis"],
            "vendor-react": ["react", "react-dom", "react-router-dom"],
          },
        },
      },
    },
  };
});
