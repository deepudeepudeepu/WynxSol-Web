import { SERVICES } from "../data/services";
import { WYNXSOL_CONFIG } from "../config/wynxsol";
import { useMeeting } from "../context/MeetingContext";
import { useWhatsApp } from "../context/WhatsAppContext";
import { usePageSeo } from "../hooks/usePageSeo";
import { SiteFooter } from "../components/shell/SiteFooter";
import { SmartLink } from "../components/shell/SmartLink";

export function ServicesHubPage() {
  usePageSeo("/services");

  const { openMeetingModal } = useMeeting();
  const { openWhatsApp } = useWhatsApp();

  return (
    <>
      <section className="seo-page-hero" aria-labelledby="services-hub-heading">
        <div className="container">
          <nav className="seo-breadcrumb" aria-label="Breadcrumb">
            <SmartLink to="/">Home</SmartLink>
            <span aria-hidden="true">/</span>
            <span>Services</span>
          </nav>

          <span className="eyebrow-editorial">Engineering Capabilities // WynxSol</span>
          <h1 className="serif-display seo-hero-title" id="services-hub-heading">
            AI &amp; Custom Software Development Services.
          </h1>
          <p className="lead-copy" style={{ maxWidth: "56ch" }}>
            Headquartered in {WYNXSOL_CONFIG.location}, WynxSol engineers custom AI systems,
            intelligent automation, bespoke software consoles, privacy-first computer vision, and
            resilient API integrations for organizations across Pakistan, the US, UK, and UAE.
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn btn--crimson"
              onClick={() => openMeetingModal("Discovery & AI Strategy")}
            >
              Book a Consultation
            </button>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => openWhatsApp()}
            >
              Discuss on WhatsApp
            </button>
          </div>
        </div>
      </section>

      <section className="seo-page-section" aria-label="Core Services">
        <div className="container">
          <div className="seo-section-head">
            <div>
              <span className="eyebrow-editorial">01 // Six Core Practices</span>
              <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)" }}>
                DEDICATED ENGINEERING DISCIPLINES.
              </h2>
            </div>
            <p className="body-copy" style={{ fontSize: "14px", maxWidth: "42ch" }}>
              Every page below maps directly to software and AI systems WynxSol actively designs,
              integrates, and deploys.
            </p>
          </div>

          <div className="seo-card-grid">
            {SERVICES.map((service) => (
              <article key={service.slug} className="seo-card">
                <div>
                  <span className="seo-card__index">{service.eyebrow}</span>
                  <h2 className="serif-display seo-card__title">{service.name}</h2>
                  <p className="body-copy" style={{ fontSize: "14px", marginBottom: "1rem" }}>
                    {service.subheadline}
                  </p>
                  <p style={{ fontSize: "12.5px", color: "var(--text-muted)", lineHeight: 1.5 }}>
                    <strong style={{ color: "var(--text-secondary)" }}>Outcome:</strong>{" "}
                    {service.afterState}
                  </p>
                </div>

                <div>
                  <SmartLink to={service.path} className="btn btn--outline btn--sm">
                    Explore {service.shortTitle} &rarr;
                  </SmartLink>
                </div>
              </article>
            ))}
          </div>

          <div className="seo-flagship-banner">
            <div style={{ maxWidth: "56ch" }}>
              <span className="eyebrow-editorial" style={{ marginBottom: "0.65rem" }}>
                Flagship Concept // Hospitality Computer Vision
              </span>
              <h2 className="serif-display" style={{ fontSize: "var(--text-xl)", marginBottom: "0.65rem" }}>
                WynxSol Restaurant Intelligence
              </h2>
              <p className="body-copy" style={{ fontSize: "14px" }}>
                Inspect our interactive 3D dining-room study, 7-table live floor simulation, and
                5-layer privacy-first computer vision architecture with zero facial recognition.
              </p>
            </div>
            <SmartLink to="/restaurant-ai" className="btn btn--crimson">
              Enter Restaurant Intelligence &rarr;
            </SmartLink>
          </div>
        </div>
      </section>

      <section className="seo-cta-band" aria-label="Start a project">
        <div className="container">
          <span className="eyebrow-editorial">Next Step // {WYNXSOL_CONFIG.slogan}</span>
          <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)", maxWidth: "20ch" }}>
            NOT SURE WHICH ARCHITECTURE FITS YOUR WORKFLOW?
          </h2>
          <p className="lead-copy" style={{ marginTop: "1rem", maxWidth: "52ch" }}>
            Start with a focused Discovery &amp; AI Strategy session or explore how our 5-stage
            engineering lifecycle delivers production software.
          </p>
          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn btn--crimson"
              onClick={() => openMeetingModal("Technical Architecture Review")}
            >
              Book Architecture Review
            </button>
            <SmartLink to="/about" className="btn btn--outline">
              About WynxSol &rarr;
            </SmartLink>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
