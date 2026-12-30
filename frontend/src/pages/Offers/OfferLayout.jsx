import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, ChevronLeft, CheckCircle2, BookOpen, Ticket, Mail } from "lucide-react";
import { Button } from "../../components/ui/button";
import { stringifyJsonLd } from "@/lib/jsonLd";
import { buildBreadcrumbSchema, buildWebPageSchema } from "./offerSchemas";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

const HOME_TITLE = "Veracity Technologies | AI-Powered Cybersecurity & Managed IT";
const HOME_DESC = "Managed IT & cybersecurity for Minnesota businesses, powered by AI and automation. SOC 2 compliant, CMMC registered. Free assessment available.";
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

const BOOK_SLUGS = new Set([
  "it-buyers-guide",
  "cybersecurity-that-works",
  "mastering-ai",
  "maximizing-ai",
]);

const VOUCHER_SLUGS = new Set([
  "2-free-hours",
  "free-network-assessment",
  "initial-consultation",
  "aspirin",
]);

const EMAIL_SLUGS = new Set([
  "cyber-security-tip-of-the-week",
  "airia-request",
]);

function getOfferSkin(slug) {
  const normalizedSlug = String(slug || "").trim().toLowerCase().replace(/^\/+|\/+$/g, "");
  if (BOOK_SLUGS.has(normalizedSlug)) return "book";
  if (VOUCHER_SLUGS.has(normalizedSlug)) return "voucher";
  if (EMAIL_SLUGS.has(normalizedSlug)) return "email";
  return null;
}

function OfferSkinBanner({ skin, pageName, title, description }) {
  if (!skin) return null;

  const displayName = pageName || title || "";
  const displayDescription = description || "";

  return (
    <div className="bg-[#1c2f4a] px-6 pt-10">
      <div className="max-w-7xl mx-auto">
        {skin === "book" && (
          <div
            data-testid="offer-skin-book"
            className="flex overflow-hidden rounded-sm bg-white shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
          >
            <div aria-hidden="true" className="w-3 shrink-0 bg-[#003B71] border-r-4 border-[#FF5722]" />
            <div className="flex flex-1 items-center gap-5 p-6 sm:p-8">
              <span className="hidden sm:flex w-12 h-12 shrink-0 items-center justify-center rounded-sm bg-[#003B71] text-white">
                <BookOpen className="w-6 h-6" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5722] mb-2">
                  Chapter One
                </p>
                <p className="text-[#1c2f4a] font-extrabold text-2xl sm:text-3xl leading-tight mb-2" style={{ fontFamily: "Outfit" }}>
                  {displayName}
                </p>
                {displayDescription && (
                  <p className="text-[#3a5068] text-sm leading-relaxed max-w-3xl">{displayDescription}</p>
                )}
              </div>
              <span aria-hidden="true" className="ml-auto hidden lg:block text-7xl font-extrabold text-[#0077B3]/10 select-none" style={{ fontFamily: "Outfit" }}>
                01
              </span>
            </div>
          </div>
        )}

        {skin === "voucher" && (
          <div
            data-testid="offer-skin-voucher"
            className="flex overflow-hidden rounded-sm border-2 border-dashed border-[#FF5722] bg-white"
          >
            <div className="flex flex-1 items-center gap-5 p-6 sm:p-8">
              <span className="hidden sm:flex w-12 h-12 shrink-0 items-center justify-center rounded-sm bg-[#FF5722] text-white">
                <Ticket className="w-6 h-6" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5722] mb-2">
                  Offer voucher
                </p>
                <p className="text-[#1c2f4a] font-extrabold text-2xl sm:text-3xl leading-tight mb-2" style={{ fontFamily: "Outfit" }}>
                  {displayName}
                </p>
                {displayDescription && (
                  <p className="text-[#3a5068] text-sm leading-relaxed max-w-3xl">{displayDescription}</p>
                )}
              </div>
            </div>
            <div className="relative w-20 sm:w-32 shrink-0 border-l-2 border-dashed border-[#FF5722]/70 bg-[#eef6fb] flex flex-col items-center justify-center gap-2 px-3 py-6 text-center">
              <span aria-hidden="true" className="absolute top-1/2 -left-[11px] w-5 h-5 -translate-y-1/2 rounded-full bg-[#1c2f4a]" />
              <Ticket className="w-6 h-6 text-[#0077B3]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#003B71]">
                Offer
              </span>
            </div>
          </div>
        )}

        {skin === "email" && (
          <div
            data-testid="offer-skin-email"
            className="overflow-hidden rounded-sm bg-white shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
          >
            <div className="flex items-center gap-3 bg-[#e8f0f8] border-b border-[#dbe7f2] px-5 py-3">
              <span aria-hidden="true" className="flex gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5722]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#0077B3]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#003B71]" />
              </span>
              <Mail className="w-4 h-4 shrink-0 text-[#0077B3]" />
              <p className="text-sm text-[#3a5068] min-w-0">
                <span className="font-bold text-[#1c2f4a]">Subject: </span>
                <span>{displayName}</span>
              </p>
            </div>
            <div className="px-6 py-6 sm:px-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0077B3] mb-2">
                Email preview
              </p>
              <p className="text-[#1c2f4a] font-extrabold text-2xl sm:text-3xl leading-tight mb-2" style={{ fontFamily: "Outfit" }}>
                {displayName}
              </p>
              {displayDescription && (
                <p className="text-[#3a5068] text-sm leading-relaxed max-w-3xl">{displayDescription}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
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

  const skin = getOfferSkin(slug);

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid={testId}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildWebPageSchema(title, description, slug)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildBreadcrumbSchema(pageName, slug)) }} />
      {(extraSchemas || []).map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(schema) }} />
      ))}

      <OfferNav />

      <main role="main">
        <OfferSkinBanner skin={skin} pageName={pageName} title={title} description={description} />
        {children}
      </main>

      {cta ? <OfferCTA title={cta.title} text={cta.text} buttonText={cta.buttonText} /> : null}

      <OfferFooter />
    </div>
  );
}
