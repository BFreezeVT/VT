import { stringifyJsonLd } from "@/lib/jsonLd";
import { useEffect } from "react";
import FreeAuditOffer from "../../sections/FreeAuditOffer";
import TechMaturityTable from "../../components/TechMaturityTable";
import { answerBoxes } from "./businessTechAssessmentData";
import { buildServiceSchema, buildBreadcrumbSchema, buildFaqSchema } from "./businessTechAssessmentSchemas";
import BTANav from "./BTANav";
import BTAHero from "./BTAHero";
import BTAAreasGrid from "./BTAAreasGrid";
import BTAAnswerBoxes from "./BTAAnswerBoxes";
import BTARelatedLinks from "./BTARelatedLinks";
import BTAFooter from "./BTAFooter";

export default function BusinessTechAssessment() {
  useEffect(() => {
    document.title = "Business Technology Assessment | Veracity Technologies";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", "Business Technology Assessment: 10 questions on IT infrastructure, cybersecurity, compliance, and continuity for Minneapolis-St. Paul businesses. Results on screen immediately.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", "https://www.veracitytechmn.com/business-technology-assessment");
    return () => {
      document.title = "Veracity Technologies | AI-Powered Cybersecurity & Managed IT";
      if (metaDesc) metaDesc.setAttribute("content", "Managed IT & cybersecurity for Minnesota businesses, powered by AI and automation. SOC 2. Named to the CRN 2026 Managed Service Provider 500 and the 2026 MSP 501. Free assessment available.");
      if (canonical) canonical.setAttribute("href", "https://www.veracitytechmn.com/");
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="business-tech-assessment-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildServiceSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildBreadcrumbSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildFaqSchema(answerBoxes)) }} />

      <BTANav />

      <main role="main">
        <BTAHero />

        {/* Assessment first: every assessment link on the site deep-links to
            #start and lands here, directly under the hero. The explanatory
            sections below stay for readers who want depth before starting. */}
        <div id="start" className="bg-[#1c2f4a] scroll-mt-20">
          <FreeAuditOffer track="technology" />
        </div>

        <BTAAreasGrid />

        {/* Maturity comparison table (GEO) */}
        <section data-testid="bta-maturity" className="py-20 bg-[#1c2f4a]">
          <div className="max-w-4xl mx-auto px-6">
            <TechMaturityTable title="The Technology Maturity Model" />
          </div>
        </section>

        <BTAAnswerBoxes />

        <BTARelatedLinks />
      </main>

      <BTAFooter />
    </div>
  );
}
