import { Navigate, useParams } from "react-router-dom";
import { WYNXSOL_CONFIG } from "../config/wynxsol";
import { BLOG_ARTICLES, getBlogArticleBySlug } from "../data/blog";
import { getServiceBySlug } from "../data/services";
import { useMeeting } from "../context/MeetingContext";
import { useWhatsApp } from "../context/WhatsAppContext";
import { usePageSeo } from "../hooks/usePageSeo";
import { SiteFooter } from "../components/shell/SiteFooter";
import { SmartLink } from "../components/shell/SmartLink";

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  return <BlogArticleContent key={article.slug} slug={article.slug} />;
}

function BlogArticleContent({ slug }: { slug: string }) {
  const article = getBlogArticleBySlug(slug) || BLOG_ARTICLES[0];
  usePageSeo(article.path);

  const { openMeetingModal } = useMeeting();
  const { openWhatsApp } = useWhatsApp();

  const author = WYNXSOL_CONFIG.founders.find((f) => f.id === article.authorId);
  const relatedServices = article.relatedServiceSlugs
    .map((svcSlug) => getServiceBySlug(svcSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <section className="seo-page-hero" aria-labelledby="blog-article-heading">
        <div className="container">
          <nav className="seo-breadcrumb" aria-label="Breadcrumb">
            <SmartLink to="/">Home</SmartLink>
            <span aria-hidden="true">/</span>
            <SmartLink to="/blog">Blog</SmartLink>
            <span aria-hidden="true">/</span>
            <span>{article.category}</span>
          </nav>

          <span className="eyebrow-editorial">{article.eyebrow}</span>
          <h1
            className="serif-display seo-hero-title"
            id="blog-article-heading"
            style={{ maxWidth: "24ch" }}
          >
            {article.title}
          </h1>

          <div className="blog-meta-bar">
            <span>
              <strong>Author:</strong> {author?.name || WYNXSOL_CONFIG.companyName}
              {author?.role ? ` (${author.role})` : ""}
            </span>
            <span>
              <strong>Published:</strong> {article.publishedAt}
            </span>
            <span>
              <strong>Read Time:</strong> {article.readTime}
            </span>
          </div>

          <div className="blog-tldr">
            <span className="seo-card__index" style={{ color: "var(--text-primary)" }}>
              Executive Summary // TL;DR
            </span>
            <p className="body-copy" style={{ fontSize: "15px", color: "var(--text-primary)" }}>
              {article.tldr}
            </p>
          </div>

          {article.githubRepoUrl && (
            <div className="seo-hero-actions">
              <a
                href={article.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                {article.githubRepoLabel || "Inspect Reference Repo on GitHub"} &rarr;
              </a>
            </div>
          )}
        </div>
      </section>

      <article className="seo-page-section" aria-label={article.title}>
        <div className="container">
          <div className="blog-prose">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="blog-section-block">
                <h2 className="serif-display blog-section-heading">{section.heading}</h2>

                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={`${section.id}-p-${pIdx}`} className="body-copy blog-paragraph">
                    {paragraph}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="seo-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.codeSnippet && (
                  <div className="blog-code-wrap">
                    <div className="blog-code-header">{section.codeSnippet.label}</div>
                    <pre className="blog-code">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}

                {section.table && (
                  <div className="blog-table-wrap">
                    <table className="blog-table">
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} scope="col">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={`${section.id}-row-${rIdx}`}>
                            {row.map((cell, cIdx) => (
                              <td key={`${section.id}-cell-${rIdx}-${cIdx}`}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      {article.faqs.length > 0 && (
        <section className="faq-scene" aria-label="Frequently Asked Questions">
          <div className="container">
            <div className="faq-grid">
              <div className="faq-aside">
                <span className="eyebrow-editorial">Technical FAQ</span>
                <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)" }}>
                  KEY QUESTIONS.
                </h2>
                <p className="body-copy" style={{ marginTop: "0.75rem", fontSize: "14px" }}>
                  Direct architectural answers from the {WYNXSOL_CONFIG.companyName} engineering team.
                </p>
              </div>

              <div className="faq-list">
                {article.faqs.map((faq) => (
                  <details key={faq.question} className="faq-item">
                    <summary className="faq-summary">{faq.question}</summary>
                    <div className="faq-answer">{faq.answer}</div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="seo-page-section seo-page-section--alt" aria-label="Related Services">
        <div className="container">
          <div className="seo-section-head">
            <div>
              <span className="eyebrow-editorial">Connected Capabilities</span>
              <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)" }}>
                RELATED ENGINEERING SERVICES.
              </h2>
            </div>
            <SmartLink to="/blog" className="btn btn--outline btn--sm">
              &larr; All Articles
            </SmartLink>
          </div>

          <div className="seo-card-grid">
            {relatedServices.map((rel) => (
              <article key={rel.slug} className="seo-card">
                <div>
                  <span className="seo-card__index">{rel.eyebrow}</span>
                  <h3 className="serif-display seo-card__title">{rel.name}</h3>
                  <p className="body-copy" style={{ fontSize: "14px" }}>
                    {rel.subheadline}
                  </p>
                </div>
                <div>
                  <SmartLink to={rel.path} className="btn btn--outline btn--sm">
                    Explore {rel.shortTitle} &rarr;
                  </SmartLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seo-cta-band" aria-label="Discuss this architecture">
        <div className="container">
          <span className="eyebrow-editorial">Next Step // {WYNXSOL_CONFIG.slogan}</span>
          <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)", maxWidth: "22ch" }}>
            {article.ctaHeading.toUpperCase()}
          </h2>
          <p className="lead-copy" style={{ marginTop: "1rem", maxWidth: "54ch" }}>
            {article.ctaDescription}
          </p>
          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn btn--crimson"
              onClick={() => openMeetingModal(article.meetingTopic)}
            >
              {article.ctaLabel}
            </button>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => openWhatsApp(article.whatsappText)}
            >
              Chat on WhatsApp
            </button>
            {article.githubRepoUrl && (
              <a
                href={article.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                {article.githubRepoLabel || "Inspect Reference Repo on GitHub"} &rarr;
              </a>
            )}
            {article.includeRestaurantDemoCta && (
              <SmartLink to="/restaurant-ai" className="btn btn--outline">
                Inspect Restaurant Intelligence &rarr;
              </SmartLink>
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
