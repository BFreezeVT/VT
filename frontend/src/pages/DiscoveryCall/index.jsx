import { stringifyJsonLd } from "@/lib/jsonLd";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, ChevronLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import Breadcrumbs from "../../components/Breadcrumbs";
import HubSpotForm from "../../components/HubSpotForm";
import { HUBSPOT_DISCOVERY_FORM_ID } from "../../lib/hubspot";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

const PAGE_URL = "https://www.veracitytechmn.com/discovery-call";
const PAGE_TITLE = "Book a Discovery Call | Veracity Technologies";
const PAGE_DESC =
  "Book a discovery call with Veracity Technologies. A short conversation about your IT, cybersecurity, and compliance needs, with no obligation.";

function DiscoveryCallNav() {
  return (
      <SiteHeader />
  );
}

function DiscoveryCallFooter() {
  return (
      <SiteFooter />
  );
}

export default function DiscoveryCall() {
  useEffect(() => {
    document.title = PAGE_TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", PAGE_DESC);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", PAGE_URL);
    return () => {
      document.title = "Veracity Technologies | AI-Powered Cybersecurity & Managed IT";
      if (metaDesc)
        metaDesc.setAttribute(
          "content",
          "Managed IT & cybersecurity for Minnesota businesses, powered by AI and automation. SOC 2. Named to the CRN 2026 Managed Service Provider 500 and the 2026 MSP 501. Free assessment available."
        );
      if (canonical) canonical.setAttribute("href", "https://www.veracitytechmn.com/");
    };
  }, []);

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
      { "@type": "ListItem", position: 2, name: "Discovery Call", item: PAGE_URL },
    ],
  };

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="discovery-call-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(breadcrumbSchema) }} />

      <DiscoveryCallNav />

      <main role="main">
        <section data-testid="discovery-call-hero" className="py-24 lg:py-28">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <div className="flex justify-center">
              <Breadcrumbs items={[{ label: "Discovery Call" }]} />
            </div>
            <p className="overline text-[#0077B3] mb-4">Discovery Call</p>
            <h1
              data-testid="discovery-call-headline"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white mb-6"
              style={{ fontFamily: "Outfit" }}
            >
              Book Your Discovery Call
            </h1>
            <p className="text-base md:text-lg text-[#94a8be] leading-relaxed mb-10 max-w-2xl mx-auto">
              A short, no-pressure conversation about your technology, security, and compliance needs. Tell us how to reach you in the form below and we will follow up to schedule a time that works for you.
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="max-w-3xl mx-auto px-6">
            <div className="bg-white rounded-lg p-6 sm:p-8">
              <HubSpotForm formId={HUBSPOT_DISCOVERY_FORM_ID} testId="discovery-call-hubspot-form" />
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 sm:p-8 mt-8">
              <h2 className="text-xl font-bold text-white mb-3">Budget planning, before we talk</h2>
              <p className="text-base text-[#c7d5e4] leading-relaxed">
                Veracity serves organizations of 10 to 300 users. As a typical planning range, our published
                pricing guidance is $125 to $175 per user per month for financial, construction, and
                manufacturing firms in Minneapolis, within a broader Minnesota range of $100 to $250 per user
                per month depending on scope. These are planning ranges, not quotes. The discovery call and an
                assessment of your environment set the final flat fee.
              </p>
            </div>
            <p className="text-center text-[#94a8be] text-sm mt-6">
              Prefer to talk now? Call us at{" "}
              <a href="tel:9529417333" className="text-white hover:text-[#0077B3] transition-colors">
                (952) 941-7333
              </a>
              .
            </p>
          </div>
        </section>
      </main>

      <DiscoveryCallFooter />
    </div>
  );
}
