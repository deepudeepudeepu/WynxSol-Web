import { useState } from "react";
import { BLOG_ARTICLES, type BlogCategory } from "../data/blog";
import { WYNXSOL_CONFIG } from "../config/wynxsol";
import { useMeeting } from "../context/MeetingContext";
import { useWhatsApp } from "../context/WhatsAppContext";
import { usePageSeo } from "../hooks/usePageSeo";
import { SiteFooter } from "../components/shell/SiteFooter";
import { SmartLink } from "../components/shell/SmartLink";

const CATEGORIES: Array<"All" | BlogCategory> = [
  "All",
  "Agentic AI",
  "Business Automation",
  "Computer Vision",
];

export function BlogHubPage() {
  usePageSeo("/blog");

  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");
  const { openMeetingModal } = useMeeting();
  const { openWhatsApp } = useWhatsApp();

  const filteredArticles =
    selectedCategory === "All"
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <>
      <section className="seo-page-hero" aria-labelledby="blog-hub-heading">
        <div className="container">
          <nav className="seo-breadcrumb" aria-label="Breadcrumb">
            <SmartLink to="/">Home</SmartLink>
            <span aria-hidden="true">/</span>
            <span>Blog</span>
          </nav>

          <span className="eyebrow-editorial">Engineering Publication // WynxSol</span>
          <h1 className="serif-display seo-hero-title" id="blog-hub-heading">
            Production AI, Automation &amp; Software Architecture.
          </h1>
          <p className="lead-copy" style={{ maxWidth: "58ch" }}>
            Technical teardowns, system architectures, and practical engineering guidance from{" "}
            {WYNXSOL_CONFIG.companyName} in {WYNXSOL_CONFIG.location}—written for founders, CTOs,
            and operations leaders building reliable systems.
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn btn--crimson"
              onClick={() => openMeetingModal("Discovery & AI Strategy")}
            >
              Book Architecture Call
            </button>
            <SmartLink to="/services" className="btn btn--outline">
              Explore Services &rarr;
            </SmartLink>
          </div>
        </div>
      </section>

      <section className="seo-page-section" aria-label="Technical Articles">
        <div className="container">
          <div className="seo-section-head">
            <div>
              <span className="eyebrow-editorial">Editorial Index</span>
              <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)" }}>
                ENGINEERING BRIEFINGS.
              </h2>
            </div>

            <div className="blog-filter-row" role="tablist" aria-label="Filter articles by category">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`btn btn--sm ${isActive ? "btn--crimson" : "btn--outline"}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="seo-card-grid">
            {filteredArticles.map((article) => {
              const author = WYNXSOL_CONFIG.founders.find((f) => f.id === article.authorId);
              return (
                <article key={article.slug} className="seo-card">
                  <div>
                    <span className="seo-card__index">
                      {article.eyebrow} &middot; {article.readTime}
                    </span>
                    <h2 className="serif-display seo-card__title">
                      <SmartLink to={article.path}>{article.title}</SmartLink>
                    </h2>
                    <p className="body-copy" style={{ fontSize: "14px", marginBottom: "1rem" }}>
                      {article.seoDescription}
                    </p>
                    <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                      By <strong style={{ color: "var(--text-secondary)" }}>{author?.name || WYNXSOL_CONFIG.companyName}</strong>
                      {" · "}
                      {article.publishedAt}
                    </p>
                  </div>

                  <div>
                    <SmartLink to={article.path} className="btn btn--outline btn--sm">
                      Read Technical Briefing &rarr;
                    </SmartLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="seo-cta-band" aria-label="Start a project">
        <div className="container">
          <span className="eyebrow-editorial">Next Step // {WYNXSOL_CONFIG.slogan}</span>
          <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)", maxWidth: "22ch" }}>
            READY TO TURN ARCHITECTURE INTO PRODUCTION SOFTWARE?
          </h2>
          <p className="lead-copy" style={{ marginTop: "1rem", maxWidth: "54ch" }}>
            Share your operational bottleneck or SaaS roadmap with our Islamabad engineering team.
          </p>
          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn btn--crimson"
              onClick={() => openMeetingModal("Technical Architecture Review")}
            >
              Book a Consultation
            </button>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => openWhatsApp()}
            >
              Chat on WhatsApp
            </button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
