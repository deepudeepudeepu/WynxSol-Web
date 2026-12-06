import { ProblemChapter3D } from "../components/restaurant/ProblemChapter3D";
import { FloorSimulationChapter } from "../components/restaurant/FloorSimulationChapter";
import { SolutionArchitectureChapter } from "../components/restaurant/SolutionArchitectureChapter";
import { RestaurantCtaSection } from "../components/restaurant/RestaurantCtaSection";
import { RESTAURANT_AI_FAQS } from "../data/services";
import { usePageSeo } from "../hooks/usePageSeo";

export function RestaurantAiPage() {
  usePageSeo("/restaurant-ai");

  return (
    <>
      <ProblemChapter3D />
      <FloorSimulationChapter />
      <SolutionArchitectureChapter />
      <section className="faq-scene" aria-labelledby="restaurant-faq-heading">
        <div className="container">
          <div className="faq-grid">
            <div className="faq-aside">
              <span className="eyebrow-editorial">Hospitality Computer Vision FAQ</span>
              <h2
                className="serif-display"
                id="restaurant-faq-heading"
                style={{ fontSize: "var(--text-2xl)", marginBottom: "0.85rem" }}
              >
                RESTAURANT INTELLIGENCE FAQ.
              </h2>
              <p className="body-copy" style={{ fontSize: "14px", maxWidth: "38ch" }}>
                Technical answers on privacy guarantees, 15-minute table alerts, and deployment with
                WynxSol.
              </p>
            </div>
            <div className="faq-list">
              {RESTAURANT_AI_FAQS.map((faq, idx) => (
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
      <RestaurantCtaSection />
    </>
  );
}
