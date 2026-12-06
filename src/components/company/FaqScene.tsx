import { HOMEPAGE_FAQS } from "../../data/services";
import { SmartLink } from "../shell/SmartLink";

export function FaqScene() {
  return (
    <section
      className="faq-scene"
      id="scene-faq"
      data-scene-index="08 | 09"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <div className="faq-grid">
          <div className="faq-aside">
            <span className="eyebrow-editorial">08 // Frequently Asked Questions</span>
            <h2
              className="serif-display"
              id="faq-heading"
              style={{ fontSize: "var(--text-3xl)", marginBottom: "1rem" }}
            >
              ANSWERS, <span className="text-chrome">ENGINEERED.</span>
            </h2>
            <p className="body-copy" style={{ fontSize: "14.5px", maxWidth: "40ch" }}>
              Clear details on how WynxSol works with organizations in Islamabad, across Pakistan,
              and internationally in the US, UK, and UAE.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginTop: "1.5rem" }}>
              <SmartLink to="/services" className="btn btn--outline btn--sm">
                Explore All Services &rarr;
              </SmartLink>
              <SmartLink to="/about" className="btn btn--outline btn--sm">
                About WynxSol
              </SmartLink>
            </div>
          </div>

          <div className="faq-list">
            {HOMEPAGE_FAQS.map((faq, index) => (
              <details key={faq.question} className="faq-item" open={index === 0}>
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
  );
}
