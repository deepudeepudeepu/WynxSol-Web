import { useState, type CSSProperties } from "react";
import { WYNXSOL_CONFIG } from "../config/wynxsol";
import { CAPABILITIES, PHILOSOPHY_PILLARS, PROCESS_STAGES } from "../data/company";
import { useMeeting } from "../context/MeetingContext";
import { useWhatsApp } from "../context/WhatsAppContext";
import { usePageSeo } from "../hooks/usePageSeo";
import { SiteFooter } from "../components/shell/SiteFooter";
import { SmartLink } from "../components/shell/SmartLink";

export function AboutPage() {
  usePageSeo("/about");

  const { openMeetingModal } = useMeeting();
  const { openWhatsApp } = useWhatsApp();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <>
      <section className="seo-page-hero" aria-labelledby="about-heading">
        <div className="container">
          <nav className="seo-breadcrumb" aria-label="Breadcrumb">
            <SmartLink to="/">Home</SmartLink>
            <span aria-hidden="true">/</span>
            <span>About WynxSol</span>
          </nav>

          <span className="eyebrow-editorial">About // {WYNXSOL_CONFIG.location}</span>
          <h1 className="serif-display seo-hero-title" id="about-heading">
            About WynxSol.
          </h1>
          <p className="lead-copy" style={{ maxWidth: "56ch", marginBottom: "1rem" }}>
            {WYNXSOL_CONFIG.slogan} {WYNXSOL_CONFIG.tagline}
          </p>
          <p className="body-copy" style={{ maxWidth: "62ch", fontSize: "15px" }}>
            WynxSol is a software development and artificial intelligence engineering studio based in{" "}
            {WYNXSOL_CONFIG.location}. We partner with ambitious teams across Pakistan as well as
            international organizations in the United States, United Kingdom, and United Arab Emirates
            to replace operational friction with dependable AI systems, automation pipelines, and
            custom software infrastructure.
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn btn--crimson"
              onClick={() => openMeetingModal("Discovery & AI Strategy")}
            >
              Book an Intro Call
            </button>
            <SmartLink to="/services" className="btn btn--outline">
              Explore Services &rarr;
            </SmartLink>
          </div>
        </div>
      </section>

      <section className="seo-page-section" aria-label="Engineering Philosophy">
        <div className="container">
          <div className="seo-section-head">
            <div>
              <span className="eyebrow-editorial">01 // Engineering Philosophy</span>
              <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)" }}>
                INTENT. INTELLIGENCE. EXECUTION.
              </h2>
            </div>
          </div>

          <div className="seo-card-grid">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <article key={pillar.id} className="seo-card">
                <div>
                  <span className="seo-card__index">{pillar.tabLabel}</span>
                  <h3 className="serif-display seo-card__title">{pillar.word}</h3>
                  <p className="body-copy" style={{ fontSize: "14.5px" }}>
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seo-page-section seo-page-section--alt" aria-label="Leadership Team">
        <div className="container">
          <div className="founders-header-row">
            <div>
              <span className="eyebrow-editorial">02 // Leadership</span>
              <h2 className="serif-display" style={{ fontSize: "var(--text-3xl)" }}>
                THE FOUNDERS.
              </h2>
            </div>
            <div className="founders-header-aside">
              <span className="founders-region-tag">
                {WYNXSOL_CONFIG.location} &amp; Global Delivery
              </span>
              <p className="body-copy" style={{ fontSize: "13px", maxWidth: "36ch" }}>
                Founder-led engineering combining software architecture, applied AI systems, and
                computer vision delivery.
              </p>
            </div>
          </div>

          <div className="founders-gallery">
            {WYNXSOL_CONFIG.founders.map((founder) => {
              const imgFailed = Boolean(failedImages[founder.id]);
              const photoVars = {
                "--photo-pos": founder.photoPosition,
                "--photo-scale": String(founder.photoScale),
              } as CSSProperties;

              return (
                <article key={founder.id} className="founder-card">
                  <div className="founder-portrait-frame">
                    {!imgFailed ? (
                      <img
                        src={founder.photoPath}
                        alt={`${founder.name}, ${founder.role} at WynxSol`}
                        width={founder.photoWidth}
                        height={founder.photoHeight}
                        className="founder-portrait-img"
                        style={photoVars}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [founder.id]: true,
                          }))
                        }
                      />
                    ) : (
                      <div className="founder-portrait-fallback" aria-hidden="true">
                        <span>{founder.initials}</span>
                      </div>
                    )}
                    <span className="founder-portrait-index" aria-hidden="true">
                      {founder.index}
                    </span>
                  </div>

                  <div className="founder-meta">
                    <div className="founder-role">{founder.role}</div>
                    <h3 className="serif-display founder-name">{founder.name}</h3>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="seo-page-section" aria-label="Capabilities and Process">
        <div className="container">
          <span className="eyebrow-editorial">03 // What We Engineer</span>
          <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)", marginBottom: "1.75rem" }}>
            SIX CORE DISCIPLINES.
          </h2>
          <div className="seo-card-grid">
            {CAPABILITIES.map((cap) => (
              <article key={cap.id} className="seo-card">
                <div>
                  <span className="seo-card__index">{cap.index} // Practice</span>
                  <h3 className="serif-display" style={{ fontSize: "1.45rem", marginBottom: "0.6rem" }}>
                    {cap.title}
                  </h3>
                  <p className="body-copy" style={{ fontSize: "13.5px" }}>
                    {cap.summary}
                  </p>
                </div>
                <div>
                  <SmartLink to={cap.servicePath} className="btn btn--outline btn--sm">
                    View Details &rarr;
                  </SmartLink>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "3.5rem" }}>
            <span className="eyebrow-editorial">04 // Execution Model</span>
            <h2 className="serif-display" style={{ fontSize: "var(--text-xl)", marginBottom: "1.25rem" }}>
              HOW WE DELIVER.
            </h2>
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

      <section className="seo-cta-band" aria-label="Contact WynxSol">
        <div className="container">
          <span className="eyebrow-editorial">Work With Us</span>
          <h2 className="serif-display" style={{ fontSize: "var(--text-2xl)", maxWidth: "20ch" }}>
            LET&apos;S BUILD YOUR NEXT SYSTEM.
          </h2>
          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn btn--crimson"
              onClick={() => openMeetingModal("Discovery & AI Strategy")}
            >
              Book a Meeting
            </button>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => openWhatsApp()}
            >
              WhatsApp Team
            </button>
            <SmartLink to="/restaurant-ai" className="btn btn--outline">
              Restaurant Intelligence &rarr;
            </SmartLink>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
