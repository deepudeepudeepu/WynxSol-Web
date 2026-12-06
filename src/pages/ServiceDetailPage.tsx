import { Navigate, useParams } from "react-router-dom";
import { PROCESS_STAGES } from "../data/company";
import { SERVICES, getServiceBySlug } from "../data/services";
import { WYNXSOL_CONFIG } from "../config/wynxsol";
import { useMeeting } from "../context/MeetingContext";
import { useWhatsApp } from "../context/WhatsAppContext";
import { usePageSeo } from "../hooks/usePageSeo";
import { SiteFooter } from "../components/shell/SiteFooter";
import { SmartLink } from "../components/shell/SmartLink";

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return <ServiceDetailContent key={service.slug} slug={service.slug} />;
}

function ServiceDetailContent({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug) || SERVICES[0];
  usePageSeo(service.path);

  const { openMeetingModal } = useMeeting();
  const { openWhatsApp } = useWhatsApp();

  const relatedServices = service.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <section className="seo-page-hero" aria-labelledby="service-detail-heading">
        <div className="container">
          <nav className="seo-breadcrumb" aria-label="Breadcrumb">
            <SmartLink to="/">Home</SmartLink>
            <span aria-hidden="true">/</span>
            <SmartLink to="/services">Services</SmartLink>
            <span aria-hidden="true">/</span>
            <span>{service.name}</span>
          </nav>

          <span className="eyebrow-editorial">{service.eyebrow}</span>
          <h1 className="serif-display seo-hero-title" id="service-detail-heading">
            {service.headline}
          </h1>
          <p className="lead-copy" style={{ maxWidth: "56ch", marginBottom: "1rem" }}>
            {service.subheadline}
          </p>
          <p className="body-copy" style={{ maxWidth: "62ch", fontSize: "15px" }}>
            {service.overview}
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn btn--crimson"
              onClick={() => openMeetingModal(service.meetingTopic)}
            >
              Book {service.shortTitle} Call
            </button>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => openWhatsApp(service.whatsappText)}
            >
              Discuss on WhatsApp
            </button>
            {(service.slug === "computer-vision" || service.slug === "ai-development") && (
              <SmartLink to="/restaurant-ai" className="btn btn--outline">
                See Restaurant Intelligence Demo &rarr;
              </SmartLink>
            )}
          </div>
        </div>
      </section>

      <section className="seo-page-section" aria-label="Operational Transformation">
        <div className="container">
          <div className="seo-section-head">
            <div>
              <span className="eyebrow-editorial">Operational Impact</span>
              <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)" }}>
                BEFORE &amp; AFTER DEPLOYMENT.
              </h2>
            </div>
          </div>

          <div className="seo-shift-grid">
            <div className="seo-shift-card">
              <span className="seo-card__index">Baseline Bottleneck</span>
              <p className="body-copy" style={{ fontSize: "15px" }}>
                {service.beforeState}
              </p>
            </div>
            <div className="seo-shift-card seo-shift-card--after">
              <span className="seo-card__index" style={{ color: "var(--text-primary)" }}>
                WynxSol Engineered State
              </span>
              <p style={{ fontSize: "15px", lineHeight: 1.6, color: "var(--text-primary)" }}>
                {service.afterState}
              </p>
            </div>
          </div>

          <div style={{ marginTop: "3rem" }}>
            <span className="eyebrow-editorial">Best Fit Organizations</span>
            <h2 className="serif-display" style={{ fontSize: "var(--text-xl)" }}>
              WHO THIS IS BUILT FOR.
            </h2>
            <ul className="seo-list">
              {service.idealFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="seo-page-section seo-page-section--alt" aria-label="Deliverables">
        <div className="container">
          <div className="seo-section-head">
            <div>
              <span className="eyebrow-editorial">Scope &amp; Architecture</span>
              <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)" }}>
                ENGINEERING DELIVERABLES.
              </h2>
            </div>
          </div>

          <div className="seo-deliverable-grid">
            {service.deliverables.map((item, idx) => (
              <article key={item.title} className="seo-card">
                <div>
                  <span className="seo-card__index">0{idx + 1} // Deliverable</span>
                  <h3 className="sans-display" style={{ fontSize: "1.15rem", marginBottom: "0.65rem" }}>
                    {item.title}
                  </h3>
                  <p className="body-copy" style={{ fontSize: "14px" }}>
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "3.25rem" }}>
            <span className="eyebrow-editorial">Execution Lifecycle</span>
            <div className="seo-process-strip">
              {PROCESS_STAGES.map((stage) => (
                <div key={stage.num} className="seo-process-step">
                  <span className="seo-card__index">{stage.hudLabel}</span>
                  <h3 className="serif-display" style={{ fontSize: "1.25rem", marginBottom: "0.4rem" }}>
                    {stage.title}
                  </h3>
                  <p className="body-copy" style={{ fontSize: "13px" }}>
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="faq-scene" aria-labelledby="service-faq-heading">
        <div className="container">
          <div className="faq-grid">
            <div className="faq-aside">
              <span className="eyebrow-editorial">Questions &amp; Answers</span>
              <h2
                className="serif-display"
                id="service-faq-heading"
                style={{ fontSize: "var(--text-2xl)", marginBottom: "0.85rem" }}
              >
                {service.shortTitle.toUpperCase()} FAQ.
              </h2>
              <p className="body-copy" style={{ fontSize: "14px", maxWidth: "38ch" }}>
                Direct engineering answers for teams evaluating {service.name.toLowerCase()} with{" "}
                {WYNXSOL_CONFIG.companyName}.
              </p>
            </div>

            <div className="faq-list">
              {service.faqs.map((faq, idx) => (
                <details key={faq.question} className="faq-item" open={idx === 0}>
                  <summary className="faq-summary">{faq.question}</summary>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="seo-page-section seo-page-section--alt" aria-label="Related Services">
        <div className="container">
          <span className="eyebrow-editorial">Connected Capabilities</span>
          <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)", marginBottom: "1.75rem" }}>
            RELATED ENGINEERING SERVICES.
          </h2>
          <div className="seo-card-grid">
            {relatedServices.map((rel) => (
              <article key={rel.slug} className="seo-card">
                <div>
                  <span className="seo-card__index">{rel.eyebrow}</span>
                  <h3 className="serif-display" style={{ fontSize: "1.45rem", marginBottom: "0.6rem" }}>
                    {rel.name}
                  </h3>
                  <p className="body-copy" style={{ fontSize: "13.5px" }}>
                    {rel.subheadline}
                  </p>
                </div>
                <div>
                  <SmartLink to={rel.path} className="btn btn--outline btn--sm">
                    View {rel.shortTitle} &rarr;
                  </SmartLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seo-cta-band" aria-label="Start this service">
        <div className="container">
          <span className="eyebrow-editorial">{WYNXSOL_CONFIG.slogan}</span>
          <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)", maxWidth: "20ch" }}>
            READY TO ENGINEER YOUR {service.shortTitle.toUpperCase()}?
          </h2>
          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn btn--crimson"
              onClick={() => openMeetingModal(service.meetingTopic)}
            >
              Book a Meeting
            </button>
            <SmartLink to="/#contact" className="btn btn--outline">
              Submit Project Brief
            </SmartLink>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
