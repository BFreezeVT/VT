import { stringifyJsonLd } from "@/lib/jsonLd";
import { useEffect } from "react";
import humanRiskSimulationData from "../../data/humanRiskSimulationData";
import { buildServiceSchema, buildBreadcrumbSchema, buildFaqSchema } from "./humanRiskSimulationSchemas";
import HRSNav from "./HRSNav";
import HRSHero from "./HRSHero";
import HRSAnswerBox from "./HRSAnswerBox";
import HRSWhyItMatters from "./HRSWhyItMatters";
import HRSLevels from "./HRSLevels";
import HRSCommonMistakes from "./HRSCommonMistakes";
import HRSTrainingAndMeasurement from "./HRSTrainingAndMeasurement";
import HRSSimulationEmbed from "./HRSSimulationEmbed";
import HRSFAQ from "./HRSFAQ";
import HRSFinalCTA from "./HRSFinalCTA";
import HRSFooter from "./HRSFooter";

export default function HumanRiskSimulation() {
  const data = humanRiskSimulationData;

  useEffect(() => {
    document.title = "Human Risk Simulation | Veracity Technologies";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", "Test your team's response to AI-driven phishing and social engineering with Veracity's free Human Risk Simulation and personalized action plan.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", "https://www.veracitytechmn.com/human-risk-simulation");
    return () => {
      document.title = "Veracity Technologies | AI-Powered Cybersecurity & Managed IT";
      if (metaDesc) metaDesc.setAttribute("content", "Managed IT & cybersecurity for Minnesota businesses, powered by AI and automation. SOC 2. Named to the CRN 2026 Managed Service Provider 500 and the 2026 MSP 501. Free assessment available.");
      if (canonical) canonical.setAttribute("href", "https://www.veracitytechmn.com/");
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="human-risk-simulation-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildServiceSchema(data)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildBreadcrumbSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildFaqSchema(data)) }} />

      <HRSNav data={data} />

      <main role="main">
        <HRSHero data={data} />
        <HRSAnswerBox data={data} />
        <HRSWhyItMatters data={data} />
        <HRSLevels data={data} />
        <HRSCommonMistakes data={data} />
        <HRSTrainingAndMeasurement data={data} />
        <HRSSimulationEmbed />
        <HRSFAQ data={data} />
        <HRSFinalCTA />
      </main>

      <HRSFooter />
    </div>
  );
}
