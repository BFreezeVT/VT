// One source of truth for assessment entry points. Every assessment link on
// the site lands directly on the start of the questions, never on a homepage
// section or halfway down a landing page. The two tracks stay distinct.
export const BUSINESS_TECH_ASSESSMENT_START = "/business-technology-assessment#start";
export const AI_READINESS_ASSESSMENT_START = "/ai-readiness-assessment#start";

// Related-link lists carry slugs; only the AI assessment slug gets the
// direct-to-start treatment, every other page keeps its plain path.
export function aiPagePath(slug) {
  return slug === "ai-readiness-assessment" ? AI_READINESS_ASSESSMENT_START : `/${slug}`;
}
