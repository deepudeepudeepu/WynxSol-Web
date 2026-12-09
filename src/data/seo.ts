import { WYNXSOL_CONFIG } from "../config/wynxsol";
import { BLOG_ARTICLES, getBlogArticleBySlug, type BlogArticleData } from "./blog";
import { CAPABILITIES, PHILOSOPHY_PILLARS, PROCESS_STAGES } from "./company";
import { PROBLEM_BEATS, SOLUTION_LAYERS } from "./restaurant";
import {
  HOMEPAGE_FAQS,
  RESTAURANT_AI_FAQS,
  SERVICES,
  getServiceBySlug,
  type FaqItem,
  type ServicePageData,
} from "./services";

export const DEFAULT_SITE_URL = "https://wynxsol.pages.dev";
export const SITE_LASTMOD = "2026-12-06";
export const BRAND_NAME = "WynxSol";
export const BRAND_ALT_NAME = "Wynx Solutions";
export const BRAND_SLOGAN = WYNXSOL_CONFIG.slogan;

export type BodyPageType =
  | "company"
  | "about"
  | "services"
  | "service-detail"
  | "restaurant-ai"
  | "blog"
  | "blog-detail";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface RouteSeoConfig {
  path: string;
  bodyPage: BodyPageType;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: "website" | "article";
  ogSiteName: string;
  ogImage: string;
  ogImageAlt: string;
  changefreq: "weekly" | "monthly";
  priority: string;
  jsonLd: Record<string, unknown>;
}

const AREA_SERVED_PLACES = [
  { "@type": "Country", name: "Pakistan" },
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "United Arab Emirates" },
];

export function stripTrailingSlash(siteUrl: string): string {
  const cleaned = siteUrl.trim().replace(/\/+$/, "");
  return cleaned || DEFAULT_SITE_URL;
}

export function normalizeRoutePath(rawPath: string): string {
  const trimmed = (rawPath || "/").trim();
  if (!trimmed || trimmed === "/" || trimmed === "/index.html") {
    return "/";
  }
  if (trimmed === "/restaurant-ai.html") {
    return "/restaurant-ai";
  }
  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, "") || "/";
}

export function buildCanonicalUrl(siteUrl: string, path: string): string {
  const base = stripTrailingSlash(siteUrl);
  const normalized = normalizeRoutePath(path);
  return normalized === "/" ? `${base}/` : `${base}${normalized}`;
}

export function buildOrganizationSchema(siteUrl: string): Record<string, unknown> {
  const base = stripTrailingSlash(siteUrl);
  return {
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: BRAND_NAME,
    alternateName: BRAND_ALT_NAME,
    slogan: BRAND_SLOGAN,
    url: `${base}/`,
    logo: {
      "@type": "ImageObject",
      url: `${base}/assets/wynxsol-logo.jpg`,
      width: 1024,
      height: 576,
    },
    image: `${base}/assets/wynxsol-logo.jpg`,
    description:
      "WynxSol is a software development and artificial intelligence company in Islamabad, Pakistan, engineering custom AI systems, intelligent automation, computer vision, agentic workflows, and scalable software for clients in Pakistan, the United States, the United Kingdom, and the United Arab Emirates.",
    email: WYNXSOL_CONFIG.contactEmail,
    telephone: `+${WYNXSOL_CONFIG.whatsappNumber}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressRegion: "Islamabad Capital Territory",
      addressCountry: "PK",
    },
    areaServed: AREA_SERVED_PLACES,
    sameAs: WYNXSOL_CONFIG.sameAs,
    founder: WYNXSOL_CONFIG.founders.map((f) => ({
      "@type": "Person",
      name: f.name,
      jobTitle: f.role,
    })),
    knowsAbout: [
      "Custom Software Development",
      "Artificial Intelligence Development",
      "Intelligent Automation",
      "Computer Vision",
      "Agentic AI Workflows",
      "System Integrations & APIs",
      "Restaurant Floor Operations Analytics",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: WYNXSOL_CONFIG.contactEmail,
      telephone: `+${WYNXSOL_CONFIG.whatsappNumber}`,
      availableLanguage: ["English", "Urdu"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "WynxSol Engineering Services",
      itemListElement: [
        ...SERVICES.map((svc) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: svc.name,
            url: buildCanonicalUrl(base, svc.path),
          },
        })),
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Restaurant Intelligence",
            url: buildCanonicalUrl(base, "/restaurant-ai"),
          },
        },
      ],
    },
  };
}

export function buildWebSiteSchema(siteUrl: string): Record<string, unknown> {
  const base = stripTrailingSlash(siteUrl);
  return {
    "@type": "WebSite",
    "@id": `${base}/#website`,
    url: `${base}/`,
    name: BRAND_NAME,
    alternateName: BRAND_ALT_NAME,
    publisher: { "@id": `${base}/#organization` },
    inLanguage: "en",
  };
}

export function buildBreadcrumbSchema(
  siteUrl: string,
  items: BreadcrumbItem[]
): Record<string, unknown> {
  const base = stripTrailingSlash(siteUrl);
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(base, item.path),
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema(
  siteUrl: string,
  service: ServicePageData
): Record<string, unknown> {
  const base = stripTrailingSlash(siteUrl);
  const url = buildCanonicalUrl(base, service.path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.seoDescription,
    url,
    provider: { "@id": `${base}/#organization` },
    areaServed: AREA_SERVED_PLACES,
  };
}

export function buildBlogPostingSchema(
  siteUrl: string,
  article: BlogArticleData
): Record<string, unknown> {
  const base = stripTrailingSlash(siteUrl);
  const url = buildCanonicalUrl(base, article.path);
  const author = WYNXSOL_CONFIG.founders.find((f) => f.id === article.authorId);

  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: article.title,
    description: article.seoDescription,
    image: `${base}/assets/wynxsol-logo.jpg`,
    datePublished: article.publishedAt,
    dateModified: SITE_LASTMOD,
    articleSection: article.category,
    keywords: article.keywords.join(", "),
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: author?.name || BRAND_NAME,
      jobTitle: author?.role,
    },
    publisher: { "@id": `${base}/#organization` },
  };
}

function createRouteConfig(
  siteUrl: string,
  params: {
    path: string;
    bodyPage: BodyPageType;
    title: string;
    description: string;
    ogType?: "website" | "article";
    changefreq: "weekly" | "monthly";
    priority: string;
    graphNodes: Record<string, unknown>[];
  }
): RouteSeoConfig {
  const base = stripTrailingSlash(siteUrl);
  const canonicalUrl = buildCanonicalUrl(base, params.path);
  return {
    path: normalizeRoutePath(params.path),
    bodyPage: params.bodyPage,
    title: params.title,
    description: params.description,
    canonicalUrl,
    ogType: params.ogType || "website",
    ogSiteName: BRAND_NAME,
    ogImage: `${base}/assets/wynxsol-logo.jpg`,
    ogImageAlt: "WynxSol metallic WS emblem",
    changefreq: params.changefreq,
    priority: params.priority,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildOrganizationSchema(base),
        buildWebSiteSchema(base),
        ...params.graphNodes,
      ],
    },
  };
}

export function getAllRouteSeoConfigs(siteUrl: string = DEFAULT_SITE_URL): RouteSeoConfig[] {
  const base = stripTrailingSlash(siteUrl);

  const homeConfig = createRouteConfig(base, {
    path: "/",
    bodyPage: "company",
    title: "WynxSol — Custom Software & AI Development Company in Islamabad",
    description:
      "WynxSol engineers custom AI systems, intelligent automation, computer vision, and scalable software for businesses in Pakistan, US, UK, and UAE.",
    changefreq: "weekly",
    priority: "1.0",
    graphNodes: [buildFaqSchema(HOMEPAGE_FAQS)],
  });

  const aboutConfig = createRouteConfig(base, {
    path: "/about",
    bodyPage: "about",
    title: "About WynxSol — AI & Software Engineering Studio in Islamabad",
    description:
      "Meet WynxSol, an Islamabad-based software development and AI engineering studio led by Deepak Raj, Muhammad Measam Raza, and Abdul Mutlib Ali serving Pakistan and global clients.",
    changefreq: "monthly",
    priority: "0.8",
    graphNodes: [
      {
        "@type": "AboutPage",
        "@id": `${buildCanonicalUrl(base, "/about")}#webpage`,
        url: buildCanonicalUrl(base, "/about"),
        name: "About WynxSol",
        isPartOf: { "@id": `${base}/#website` },
        about: { "@id": `${base}/#organization` },
      },
      buildBreadcrumbSchema(base, [
        { name: "Home", path: "/" },
        { name: "About WynxSol", path: "/about" },
      ]),
    ],
  });

  const servicesHubUrl = buildCanonicalUrl(base, "/services");
  const servicesHubConfig = createRouteConfig(base, {
    path: "/services",
    bodyPage: "services",
    title: "AI & Custom Software Development Services | WynxSol",
    description:
      "Explore WynxSol engineering services: custom AI systems, intelligent automation, custom software, privacy-first computer vision, agentic workflows, and system integrations.",
    changefreq: "weekly",
    priority: "0.9",
    graphNodes: [
      {
        "@type": "CollectionPage",
        "@id": `${servicesHubUrl}#webpage`,
        url: servicesHubUrl,
        name: "WynxSol Engineering Services",
        isPartOf: { "@id": `${base}/#website` },
        about: { "@id": `${base}/#organization` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: SERVICES.map((svc, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: svc.name,
            url: buildCanonicalUrl(base, svc.path),
          })),
        },
      },
      buildBreadcrumbSchema(base, [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    ],
  });

  const serviceDetailConfigs = SERVICES.map((service) =>
    createRouteConfig(base, {
      path: service.path,
      bodyPage: "service-detail",
      title: service.seoTitle,
      description: service.seoDescription,
      changefreq: "monthly",
      priority: "0.85",
      graphNodes: [
        buildServiceSchema(base, service),
        buildBreadcrumbSchema(base, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: service.path },
        ]),
        buildFaqSchema(service.faqs),
      ],
    })
  );

  const restaurantUrl = buildCanonicalUrl(base, "/restaurant-ai");
  const restaurantConfig = createRouteConfig(base, {
    path: "/restaurant-ai",
    bodyPage: "restaurant-ai",
    title: "Restaurant Intelligence — Computer Vision Floor Analytics | WynxSol",
    description:
      "Eliminate dining-room blind spots with WynxSol Restaurant Intelligence. Privacy-first computer vision for table turnover, 15-minute waiter alerts, and floor telemetry with zero facial recognition.",
    changefreq: "monthly",
    priority: "0.85",
    graphNodes: [
      {
        "@type": "SoftwareApplication",
        "@id": `${restaurantUrl}#software`,
        name: "WynxSol Restaurant Intelligence",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: restaurantUrl,
        description:
          "Privacy-conscious computer vision concept converting authorised restaurant dining-room camera feeds into live table status, 15-minute waiter alerts, and cleaning coordination with zero facial recognition.",
        creator: { "@id": `${base}/#organization` },
      },
      buildBreadcrumbSchema(base, [
        { name: "Home", path: "/" },
        { name: "Restaurant Intelligence", path: "/restaurant-ai" },
      ]),
      buildFaqSchema(RESTAURANT_AI_FAQS),
    ],
  });

  const blogHubUrl = buildCanonicalUrl(base, "/blog");
  const blogHubConfig = createRouteConfig(base, {
    path: "/blog",
    bodyPage: "blog",
    title: "Engineering Blog — Production AI, Automation & Software | WynxSol",
    description:
      "Technical articles and architectural teardowns on production AI agents, intelligent workflow automation, privacy-first computer vision, and SaaS engineering by WynxSol.",
    changefreq: "weekly",
    priority: "0.9",
    graphNodes: [
      {
        "@type": "CollectionPage",
        "@id": `${blogHubUrl}#webpage`,
        url: blogHubUrl,
        name: "WynxSol Engineering Blog",
        isPartOf: { "@id": `${base}/#website` },
        about: { "@id": `${base}/#organization` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: BLOG_ARTICLES.map((article, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: article.title,
            url: buildCanonicalUrl(base, article.path),
          })),
        },
      },
      buildBreadcrumbSchema(base, [
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]),
    ],
  });

  const blogDetailConfigs = BLOG_ARTICLES.map((article) =>
    createRouteConfig(base, {
      path: article.path,
      bodyPage: "blog-detail",
      title: article.seoTitle,
      description: article.seoDescription,
      ogType: "article",
      changefreq: "monthly",
      priority: "0.85",
      graphNodes: [
        buildBlogPostingSchema(base, article),
        buildBreadcrumbSchema(base, [
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: article.title, path: article.path },
        ]),
        ...(article.faqs.length > 0 ? [buildFaqSchema(article.faqs)] : []),
      ],
    })
  );

  return [
    homeConfig,
    aboutConfig,
    servicesHubConfig,
    ...serviceDetailConfigs,
    restaurantConfig,
    blogHubConfig,
    ...blogDetailConfigs,
  ];
}

export function getRouteSeoConfig(
  rawPath: string,
  siteUrl: string = DEFAULT_SITE_URL
): RouteSeoConfig {
  const normalized = normalizeRoutePath(rawPath);
  const allConfigs = getAllRouteSeoConfigs(siteUrl);
  return allConfigs.find((cfg) => cfg.path === normalized) || allConfigs[0];
}

export function buildSitemapXml(siteUrl: string = DEFAULT_SITE_URL): string {
  const configs = getAllRouteSeoConfigs(siteUrl);
  const urlEntries = configs
    .map(
      (cfg) => `  <url>
    <loc>${escapeHtml(cfg.canonicalUrl)}</loc>
    <lastmod>${SITE_LASTMOD}</lastmod>
    <changefreq>${cfg.changefreq}</changefreq>
    <priority>${cfg.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replaceAll("</", "<\\/");
}

function renderNavHtml(): string {
  return `<header style="padding:20px 24px;border-bottom:1px solid #222;background:#000;color:#fff">
  <nav aria-label="Primary Navigation" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center">
    <a href="/" style="color:#fff;font-weight:600;text-decoration:none">WYNXSOL</a>
    <a href="/services" style="color:#d4d4d8">Services</a>
    <a href="/about" style="color:#d4d4d8">About</a>
    <a href="/restaurant-ai" style="color:#d4d4d8">Restaurant Intelligence</a>
    <a href="/blog" style="color:#d4d4d8">Blog</a>
    <a href="/#contact" style="color:#d4d4d8">Contact</a>
  </nav>
</header>`;
}

function renderFooterHtml(): string {
  const serviceLinks = SERVICES.map(
    (s) => `<a href="${escapeHtml(s.path)}" style="color:#d4d4d8">${escapeHtml(s.shortTitle)}</a>`
  ).join(" &middot; ");

  return `<footer style="padding:32px 24px;border-top:1px solid #222;background:#000;color:#a1a1aa">
  <p><strong style="color:#fff">${BRAND_NAME}</strong> — ${escapeHtml(BRAND_SLOGAN)}</p>
  <p>Islamabad, Pakistan &middot; Serving Pakistan, United States, United Kingdom &amp; United Arab Emirates</p>
  <p>Email: <a href="mailto:${escapeHtml(WYNXSOL_CONFIG.contactEmail)}" style="color:#fff">${escapeHtml(WYNXSOL_CONFIG.contactEmail)}</a></p>
  <p>Services: ${serviceLinks} &middot; <a href="/blog" style="color:#d4d4d8">Engineering Blog</a></p>
</footer>`;
}

function renderFaqSectionHtml(faqs: FaqItem[]): string {
  const items = faqs
    .map(
      (f) => `<article style="margin-bottom:16px">
  <h3>${escapeHtml(f.question)}</h3>
  <p>${escapeHtml(f.answer)}</p>
</article>`
    )
    .join("\n");
  return `<section aria-label="Frequently Asked Questions" style="margin-top:32px">
<h2>Frequently Asked Questions</h2>
${items}
</section>`;
}

export function buildRoutePreRenderHtml(
  rawPath: string,
  siteUrl: string = DEFAULT_SITE_URL
): string {
  const normalized = normalizeRoutePath(rawPath);
  const config = getRouteSeoConfig(normalized, siteUrl);

  let mainBody = "";

  if (normalized === "/") {
    const pillarsHtml = PHILOSOPHY_PILLARS.map(
      (p) => `<li><strong>${escapeHtml(p.word)}</strong> ${escapeHtml(p.description)}</li>`
    ).join("");
    const servicesHtml = SERVICES.map(
      (s) =>
        `<li><a href="${escapeHtml(s.path)}" style="color:#fff"><strong>${escapeHtml(s.name)}</strong></a> — ${escapeHtml(s.subheadline)}</li>`
    ).join("");
    const processHtml = PROCESS_STAGES.map(
      (st) => `<li><strong>${escapeHtml(st.num)} ${escapeHtml(st.title)}</strong>: ${escapeHtml(st.description)}</li>`
    ).join("");
    const foundersHtml = WYNXSOL_CONFIG.founders
      .map((f) => `<li>${escapeHtml(f.name)} — ${escapeHtml(f.role)}</li>`)
      .join("");

    mainBody = `<main style="background:#000;color:#fff;font-family:sans-serif;padding:48px 24px;max-width:960px;margin:0 auto">
  <p>${escapeHtml(BRAND_SLOGAN)}</p>
  <h1>${BRAND_NAME} — Custom Software &amp; AI Development Company in Islamabad</h1>
  <p>${escapeHtml(config.description)}</p>
  <section>
    <h2>Engineering Philosophy</h2>
    <ul>${pillarsHtml}</ul>
  </section>
  <section>
    <h2>Core Services</h2>
    <ul>${servicesHtml}</ul>
    <p><a href="/services" style="color:#fff">Explore all WynxSol services</a> &middot; <a href="/restaurant-ai" style="color:#fff">Inspect Restaurant Intelligence</a></p>
  </section>
  <section>
    <h2>5-Stage Engineering Process</h2>
    <ol>${processHtml}</ol>
  </section>
  <section>
    <h2>Leadership</h2>
    <ul>${foundersHtml}</ul>
  </section>
  ${renderFaqSectionHtml(HOMEPAGE_FAQS)}
</main>`;
  } else if (normalized === "/about") {
    const pillarsHtml = PHILOSOPHY_PILLARS.map(
      (p) => `<li><strong>${escapeHtml(p.word)}</strong> ${escapeHtml(p.description)}</li>`
    ).join("");
    const foundersHtml = WYNXSOL_CONFIG.founders
      .map((f) => `<li><strong>${escapeHtml(f.name)}</strong> — ${escapeHtml(f.role)}</li>`)
      .join("");
    const capabilitiesHtml = CAPABILITIES.map(
      (c) => `<li><a href="${escapeHtml(c.servicePath)}" style="color:#fff">${escapeHtml(c.title)}</a>: ${escapeHtml(c.summary)}</li>`
    ).join("");

    mainBody = `<main style="background:#000;color:#fff;font-family:sans-serif;padding:48px 24px;max-width:960px;margin:0 auto">
  <nav aria-label="Breadcrumb"><a href="/" style="color:#d4d4d8">Home</a> / About WynxSol</nav>
  <h1>About ${BRAND_NAME}</h1>
  <p>${escapeHtml(BRAND_SLOGAN)} ${escapeHtml(config.description)}</p>
  <section>
    <h2>Engineering Philosophy</h2>
    <ul>${pillarsHtml}</ul>
  </section>
  <section>
    <h2>What We Engineer</h2>
    <ul>${capabilitiesHtml}</ul>
  </section>
  <section>
    <h2>Leadership Team</h2>
    <ul>${foundersHtml}</ul>
  </section>
</main>`;
  } else if (normalized === "/services") {
    const serviceList = SERVICES.map(
      (s) => `<article style="margin-bottom:24px">
  <h2><a href="${escapeHtml(s.path)}" style="color:#fff">${escapeHtml(s.index)} — ${escapeHtml(s.name)}</a></h2>
  <p>${escapeHtml(s.subheadline)}</p>
  <p>${escapeHtml(s.overview)}</p>
</article>`
    ).join("\n");

    mainBody = `<main style="background:#000;color:#fff;font-family:sans-serif;padding:48px 24px;max-width:960px;margin:0 auto">
  <nav aria-label="Breadcrumb"><a href="/" style="color:#d4d4d8">Home</a> / Services</nav>
  <h1>AI &amp; Custom Software Development Services</h1>
  <p>${escapeHtml(config.description)}</p>
  ${serviceList}
  <section>
    <h2>Flagship Computer Vision Concept</h2>
    <p><a href="/restaurant-ai" style="color:#fff">WynxSol Restaurant Intelligence</a> — Privacy-first computer vision for dining-room table visibility and 15-minute staff alerts.</p>
  </section>
</main>`;
  } else if (normalized === "/restaurant-ai") {
    const beatsHtml = PROBLEM_BEATS.map(
      (b) => `<li><strong>${escapeHtml(b.title)}</strong>: ${escapeHtml(b.desc)}</li>`
    ).join("");
    const layersHtml = SOLUTION_LAYERS.map(
      (l) => `<li><strong>${escapeHtml(l.num)} ${escapeHtml(l.title)}</strong>: ${escapeHtml(l.description)}</li>`
    ).join("");

    mainBody = `<main style="background:#000;color:#fff;font-family:sans-serif;padding:48px 24px;max-width:960px;margin:0 auto">
  <nav aria-label="Breadcrumb"><a href="/" style="color:#d4d4d8">Home</a> / Restaurant Intelligence</nav>
  <h1>Restaurant Intelligence — Computer Vision Floor Analytics</h1>
  <p>${escapeHtml(config.description)}</p>
  <section>
    <h2>Operational Blind Spots Addressed</h2>
    <ul>${beatsHtml}</ul>
  </section>
  <section>
    <h2>5-Layer System Architecture</h2>
    <ol>${layersHtml}</ol>
  </section>
  ${renderFaqSectionHtml(RESTAURANT_AI_FAQS)}
</main>`;
  } else if (normalized.startsWith("/services/")) {
    const slug = normalized.replace("/services/", "");
    const service = getServiceBySlug(slug) || SERVICES[0];
    const deliverablesHtml = service.deliverables
      .map((d) => `<li><strong>${escapeHtml(d.title)}</strong>: ${escapeHtml(d.detail)}</li>`)
      .join("");
    const idealForHtml = service.idealFor.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

    mainBody = `<main style="background:#000;color:#fff;font-family:sans-serif;padding:48px 24px;max-width:960px;margin:0 auto">
  <nav aria-label="Breadcrumb"><a href="/" style="color:#d4d4d8">Home</a> / <a href="/services" style="color:#d4d4d8">Services</a> / ${escapeHtml(service.name)}</nav>
  <h1>${escapeHtml(service.headline)}</h1>
  <p>${escapeHtml(service.subheadline)}</p>
  <p>${escapeHtml(service.overview)}</p>
  <section>
    <h2>Operational Shift</h2>
    <p><strong>Before:</strong> ${escapeHtml(service.beforeState)}</p>
    <p><strong>After:</strong> ${escapeHtml(service.afterState)}</p>
  </section>
  <section>
    <h2>Engineering Deliverables</h2>
    <ul>${deliverablesHtml}</ul>
  </section>
  <section>
    <h2>Who This Is Built For</h2>
    <ul>${idealForHtml}</ul>
  </section>
  ${renderFaqSectionHtml(service.faqs)}
</main>`;
  } else if (normalized === "/blog") {
    const articlesHtml = BLOG_ARTICLES.map(
      (a) => `<article style="margin-bottom:24px">
  <h2><a href="${escapeHtml(a.path)}" style="color:#fff">${escapeHtml(a.title)}</a></h2>
  <p>${escapeHtml(a.category)} &middot; ${escapeHtml(a.publishedAt)} &middot; ${escapeHtml(a.readTime)}</p>
  <p>${escapeHtml(a.seoDescription)}</p>
</article>`
    ).join("\n");

    mainBody = `<main style="background:#000;color:#fff;font-family:sans-serif;padding:48px 24px;max-width:960px;margin:0 auto">
  <nav aria-label="Breadcrumb"><a href="/" style="color:#d4d4d8">Home</a> / Blog</nav>
  <h1>WynxSol Engineering Blog</h1>
  <p>${escapeHtml(config.description)}</p>
  ${articlesHtml}
</main>`;
  } else if (normalized.startsWith("/blog/")) {
    const slug = normalized.replace("/blog/", "");
    const article = getBlogArticleBySlug(slug) || BLOG_ARTICLES[0];
    const sectionsHtml = article.sections
      .map(
        (sec) => `<section style="margin-top:24px">
  <h2>${escapeHtml(sec.heading)}</h2>
  ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n  ")}
</section>`
      )
      .join("\n");

    const repoHtml = article.githubRepoUrl
      ? `<p><a href="${escapeHtml(article.githubRepoUrl)}" style="color:#fff">${escapeHtml(article.githubRepoLabel || "Inspect Reference Repo on GitHub")}</a></p>`
      : "";

    mainBody = `<main style="background:#000;color:#fff;font-family:sans-serif;padding:48px 24px;max-width:960px;margin:0 auto">
  <nav aria-label="Breadcrumb"><a href="/" style="color:#d4d4d8">Home</a> / <a href="/blog" style="color:#d4d4d8">Blog</a> / ${escapeHtml(article.category)}</nav>
  <h1>${escapeHtml(article.title)}</h1>
  <p><strong>TL;DR:</strong> ${escapeHtml(article.tldr)}</p>
  ${repoHtml}
  ${sectionsHtml}
  ${renderFaqSectionHtml(article.faqs)}
</main>`;
  }

  return `${renderNavHtml()}\n${mainBody}\n${renderFooterHtml()}`;
}
