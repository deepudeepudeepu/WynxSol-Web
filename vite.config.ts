import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
      if (!outDir) return;
      if (siteUrl !== DEFAULT_SITE_URL) {
        for (const file of ["robots.txt", "sitemap.xml"]) {
          const target = resolve(outDir, file);
          if (existsSync(target)) {
            const content = readFileSync(target, "utf8");
            writeFileSync(target, content.replaceAll(DEFAULT_SITE_URL, siteUrl), "utf8");
          }
        }
      }

      const indexPath = resolve(outDir, "index.html");
      if (existsSync(indexPath)) {
        const restTitle =
          "Restaurant Intelligence — Computer Vision Floor Operations | Wynx Solutions";
        const restDesc =
          "Interactive computer vision concept for restaurant dining floor visibility: real-time table occupancy, 15-minute waiter alerts, and cleaning coordination with zero facial recognition.";
        const restUrl = `${siteUrl}/restaurant-ai`;

        let restHtml = readFileSync(indexPath, "utf8");
        restHtml = restHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${restTitle}</title>`)
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${restUrl}" />`
          )
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${restDesc}" />`
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${restTitle}" />`
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${restDesc}" />`
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${restUrl}" />`
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:title" content="${restTitle}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:description" content="${restDesc}" />`
          )
          .replace(/<body[^>]*data-page="company"[^>]*>/, `<body data-page="restaurant">`)
          .replace(
            '<div id="root"></div>',
            `<div id="root"><main style="background:#000;color:#fff;font-family:sans-serif;padding:48px 24px"><h1>Restaurant Intelligence — Computer Vision Floor Operations</h1><p>${restDesc}</p></main></div>`
          );

        const restDir = resolve(outDir, "restaurant-ai");
        mkdirSync(restDir, { recursive: true });
        writeFileSync(resolve(restDir, "index.html"), restHtml, "utf8");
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
