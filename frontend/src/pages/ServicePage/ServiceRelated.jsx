import { Link } from "react-router-dom";
import coreServicesData from "../../data/coreServicesData";
import aiPagesData from "../../data/aiPagesData";
import industryData from "../../data/industryData";
import { aiPagePath } from "../../lib/assessmentLinks";

const linkClass = "text-sm text-[#0077B3] border border-[#d0dcea] hover:border-[#0077B3] px-5 py-2.5 transition-colors";

export default function ServiceRelated({ svc }) {
  const otherServices = coreServicesData.filter((s) => svc.relatedServiceSlugs.includes(s.slug));
  const relatedAi = svc.relatedAiSlug ? aiPagesData.find((p) => p.slug === svc.relatedAiSlug) : null;

  return (
    <section className="py-16 bg-white" data-testid="service-related-links">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-xl font-bold text-[#1c2f4a] mb-3" style={{ fontFamily: "Outfit, sans-serif" }}>Related services and next steps</h2>
        <p className="text-[#3a5068] text-sm mb-4">Keep exploring, or start with the assessment that matches your question.</p>
        <div className="flex justify-center gap-3 flex-wrap mb-8">
          {otherServices.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} data-testid={`related-service-${s.slug}`} className={linkClass}>{s.name}</Link>
          ))}
          {relatedAi && (
            <Link key={relatedAi.slug} to={aiPagePath(relatedAi.slug)} data-testid={`related-service-ai-${relatedAi.slug}`} className={linkClass}>{relatedAi.name}</Link>
          )}
          <Link to="/business-technology-assessment#start" data-testid="related-service-bta" className={linkClass}>Business Technology Assessment</Link>
          <Link to="/ai-readiness-assessment#start" data-testid="related-service-ai-assessment" className={linkClass}>AI Readiness Assessment</Link>
        </div>
        <p className="text-[#3a5068] text-sm mb-4">Industries we serve:</p>
        <div className="flex justify-center gap-3 flex-wrap">
          {industryData.map((ind) => (
            <Link key={ind.slug} to={`/industries/${ind.slug}`} data-testid={`related-service-industry-${ind.slug}`} className={linkClass}>{ind.name}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}
