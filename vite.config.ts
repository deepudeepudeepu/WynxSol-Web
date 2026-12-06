import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import {
  DEFAULT_SITE_URL,
  buildRoutePreRenderHtml,
  buildSitemapXml,
  escapeHtml,
  getAllRouteSeoConfigs,
  serializeJsonLd,
  type RouteSeoConfig,
} from "./src/data/seo";

function getSiteUrl(): string {
  const raw = process.env.VITE_SITE_URL?.trim();
  return raw ? raw.replace(/\/+$/, "") : DEFAULT_SITE_URL;
}

function applyRouteSeoToTemplate(
  baseTemplateHtml: string,
  config: RouteSeoConfig,
  siteUrl: string
): string {
  const safeTitle = escapeHtml(config.title);
  const safeDesc = escapeHtml(config.description);
  const safeUrl = escapeHtml(config.canonicalUrl);
  const safeSiteName = escapeHtml(config.ogSiteName);
  const safeImageAlt = escapeHtml(config.ogImageAlt);
  const safeJsonLd = serializeJsonLd(config.jsonLd);
  const preRenderedBody = buildRoutePreRenderHtml(config.path, siteUrl);

  return baseTemplateHtml
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${safeTitle}</title>`)
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      () => `<link rel="canonical" href="${safeUrl}" />`
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      () => `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
      () => `<meta property="og:type" content="${config.ogType}" />`
    )
    .replace(
      /<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/?>/,
      () => `<meta property="og:site_name" content="${safeSiteName}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      () => `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      () => `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      () => `<meta property="og:url" content="${safeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
      () => `<meta property="og:image:alt" content="${safeImageAlt}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      () => `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      () => `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<script\s+type="application\/ld\+json"\s+id="wynx-structured-data">[\s\S]*?<\/script>/,
      () => `<script type="application/ld+json" id="wynx-structured-data">${safeJsonLd}</script>`
    )
    .replace(
      /<body[^>]*data-page="[^"]*"[^>]*>/,
      () => `<body data-page="${config.bodyPage}">`
    )
    .replace(
      '<div id="root"></div>',
      () => `<div id="root">${preRenderedBody}</div>`
    );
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
        const robotsPath = resolve(outDir, "robots.txt");
        if (existsSync(robotsPath)) {
          const robotsContent = readFileSync(robotsPath, "utf8");
          writeFileSync(robotsPath, robotsContent.replaceAll(DEFAULT_SITE_URL, siteUrl), "utf8");
        }
      }

      writeFileSync(resolve(outDir, "sitemap.xml"), buildSitemapXml(siteUrl), "utf8");

      const indexPath = resolve(outDir, "index.html");
      if (!existsSync(indexPath)) return;

      const baseTemplateHtml = readFileSync(indexPath, "utf8");
      const allRoutes = getAllRouteSeoConfigs(siteUrl);

      for (const routeConfig of allRoutes) {
        const renderedHtml = applyRouteSeoToTemplate(baseTemplateHtml, routeConfig, siteUrl);
        if (routeConfig.path === "/") {
          writeFileSync(indexPath, renderedHtml, "utf8");
        } else {
          // Flat .html files avoid Cloudflare Pages 308 trailing-slash redirects
          const relSubPath = routeConfig.path.replace(/^\/+/, "");
          const targetPath = resolve(outDir, `${relSubPath}.html`);
          mkdirSync(dirname(targetPath), { recursive: true });
          writeFileSync(targetPath, renderedHtml, "utf8");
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
