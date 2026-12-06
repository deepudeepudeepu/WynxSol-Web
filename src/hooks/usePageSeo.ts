import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DEFAULT_SITE_URL, getRouteSeoConfig } from "../data/seo";

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string): void {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertStructuredData(jsonLd: Record<string, unknown>): void {
  let script = document.getElementById("wynx-structured-data") as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = "wynx-structured-data";
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLd);
}

export function usePageSeo(routePath: string): void {
  useEffect(() => {
    const origin =
      typeof window !== "undefined" && window.location.origin.startsWith("http")
        ? window.location.origin
        : DEFAULT_SITE_URL;

    const seo = getRouteSeoConfig(routePath, origin);

    document.title = seo.title;
    document.body.dataset.page = seo.bodyPage;

    upsertCanonical(seo.canonicalUrl);
    upsertMeta("name", "description", seo.description);

    upsertMeta("property", "og:type", seo.ogType);
    upsertMeta("property", "og:site_name", seo.ogSiteName);
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", seo.canonicalUrl);
    upsertMeta("property", "og:image", seo.ogImage);
    upsertMeta("property", "og:image:alt", seo.ogImageAlt);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
    upsertMeta("name", "twitter:image", seo.ogImage);

    upsertStructuredData(seo.jsonLd);

    ScrollTrigger.refresh();
  }, [routePath]);
}
