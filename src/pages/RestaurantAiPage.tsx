import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProblemChapter3D } from "../components/restaurant/ProblemChapter3D";
import { FloorSimulationChapter } from "../components/restaurant/FloorSimulationChapter";
import { SolutionArchitectureChapter } from "../components/restaurant/SolutionArchitectureChapter";
import { RestaurantCtaSection } from "../components/restaurant/RestaurantCtaSection";

export function RestaurantAiPage() {
  useEffect(() => {
    document.title = "Restaurant Intelligence — Computer Vision Floor Operations | Wynx Solutions";
    document.body.dataset.page = "restaurant-ai";

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Interactive computer vision concept for restaurant dining floor visibility: real-time table occupancy, 15-minute waiter alerts, and cleaning coordination with zero facial recognition."
      );
    }

    const pageUrl = `${window.location.origin}/restaurant-ai`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", pageUrl);
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute("content", pageUrl);
    }

    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      <ProblemChapter3D />
      <FloorSimulationChapter />
      <SolutionArchitectureChapter />
      <RestaurantCtaSection />
    </>
  );
}
