import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, ChevronLeft, CheckCircle2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { stringifyJsonLd } from "@/lib/jsonLd";
import { buildBreadcrumbSchema, buildWebPageSchema } from "./offerSchemas";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

const HOME_TITLE = "Veracity Technologies | AI-Powered Cybersecurity & Managed IT";
const HOME_DESC = "Managed IT & cybersecurity for Minnesota businesses, powered by AI and automation. SOC 2. Named to the CRN 2026 Managed Service Provider 500 and the 2026 MSP 501. Free assessment available.";
const HOME_CANONICAL = "https://www.veracitytechmn.com/";

function OfferNav() {
  return (
      <SiteHeader />
  );
}

function OfferFooter() {
  return (
      <SiteFooter />
  );
}

function OfferCTA({ title, text, buttonText }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#0077B3] mx-auto mb-4" />
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1c2f4a] mb-4" style={{ fontFamily: "Outfit" }}>
          {title}
        </h2>
        <p className="text-[#3a5068] text-base mb-8 max-w-xl mx-auto">{text}</p>
        <Link to="/business-technology-assessment#start">
          <Button className="bg-[#003B71] hover:bg-[#002a52] text-white rounded-sm font-semibold px-8 h-12">
            {buttonText}
          </Button>
        </Link>
        <p className="text-[#4a5e78] text-xs mt-3">Or call (952) 941-7333</p>
      </div>
    </section>
  );
}

/**
 * Shared layout for the buyer offer pages ported from veracitytech.com.
 * Handles title, meta description, canonical, JSON-LD, slim nav, CTA, and footer.
 */
export default function OfferLayout({ title, description, slug, pageName, testId, cta, extraSchemas, children }) {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", `https://www.veracitytechmn.com/${slug}`);
    return () => {
      document.title = HOME_TITLE;
      if (metaDesc) metaDesc.setAttribute("content", HOME_DESC);
      if (canonical) canonical.setAttribute("href", HOME_CANONICAL);
    };
  }, [title, description, slug]);

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid={testId}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildWebPageSchema(title, description, slug)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildBreadcrumbSchema(pageName, slug)) }} />
      {(extraSchemas || []).map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(schema) }} />
      ))}

      <OfferNav />

      <main role="main">{children}</main>

      {cta ? <OfferCTA title={cta.title} text={cta.text} buttonText={cta.buttonText} /> : null}

      <OfferFooter />
    </div>
  );
}
