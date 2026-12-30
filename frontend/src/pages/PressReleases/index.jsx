import { stringifyJsonLd } from "@/lib/jsonLd";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Award, Newspaper, Radio, Phone, ArrowRight, ChevronLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

const SAMPLE_OUTLETS = [
  "Minnesota Daily Digest",
  "Minnesota Industry News",
  "North Star State News",
  "The Saint Paul Press",
  "Entertainment Update Minnesota",
  "24/7 Business Reporter",
  "American Financial Tribune",
  "Business Herald Online",
  "Global Business Watch",
  "Small Business News Today",
  "Small Business World Journal",
  "The Business Gazette Online",
];

export default function PressReleases() {
  useEffect(() => {
    const title = "Press Releases | Veracity Technologies";
    const desc = "Veracity Technologies named to the CRN 2026 Managed Service Provider 500 and the 2026 MSP 501. Read our latest press releases and coverage.";
    const url = "https://www.veracitytechmn.com/press-releases";
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", desc);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);
    const ogTags = [
      ['meta[property="og:url"]', "content", url],
      ['meta[property="og:title"]', "content", title],
      ['meta[property="og:description"]', "content", desc],
      ['meta[name="twitter:url"]', "content", url],
      ['meta[name="twitter:title"]', "content", title],
      ['meta[name="twitter:description"]', "content", desc],
    ];
    ogTags.forEach(([selector, attr, value]) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    });
    return () => {
      document.title = "Veracity Technologies | AI-Powered Cybersecurity & Managed IT";
      if (canonical) canonical.setAttribute("href", "https://www.veracitytechmn.com/");
      const defaults = [
        ['meta[property="og:url"]', "content", "https://www.veracitytechmn.com/"],
        ['meta[property="og:title"]', "content", "Managed IT & Cybersecurity Built for AI + Automation | Veracity Technologies"],
        ['meta[property="og:description"]', "content", "Managed IT and cybersecurity for Minnesota businesses, delivered through AI, automation, and proactive intelligence. Free business technology assessment."],
        ['meta[name="twitter:url"]', "content", "https://www.veracitytechmn.com/"],
        ['meta[name="twitter:title"]', "content", "Managed IT & Cybersecurity, Evolved | Veracity Technologies"],
        ['meta[name="twitter:description"]', "content", "Managed IT and cybersecurity delivered through AI, automation, and proactive intelligence. Minnesota businesses trust Veracity."],
      ];
      defaults.forEach(([selector, attr, value]) => {
        const el = document.querySelector(selector);
        if (el) el.setAttribute(attr, value);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="press-releases-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Press Releases - Veracity Technologies",
        description: "Veracity Technologies named to the CRN 2026 Managed Service Provider 500 and the 2026 MSP 501. Read our latest press releases and coverage.",
        url: "https://www.veracitytechmn.com/press-releases",
        publisher: { "@type": "Organization", name: "Veracity Technologies" },
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
          { "@type": "ListItem", position: 2, name: "Press Releases", item: "https://www.veracitytechmn.com/press-releases" },
        ],
      }) }} />

      <SiteHeader />

      <main role="main">
        <section className="py-24 lg:py-32" aria-label="Press releases overview">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex justify-center">
              <Breadcrumbs items={[{ label: "Press Releases" }]} />
            </div>
            <p className="overline text-[#0077B3] mb-4 text-center">Press Releases</p>
            <h1 data-testid="press-headline" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white mb-6 text-center" style={{ fontFamily: "Outfit" }}>
              News from Veracity Technologies
            </h1>
            <p className="text-base md:text-lg text-[#94a8be] leading-relaxed max-w-2xl mx-auto text-center">
              Announcements, awards, and recognition for the work we do for Minnesota businesses.
            </p>
          </div>
        </section>

        <section className="pb-24" aria-label="Latest release">
          <div className="max-w-5xl mx-auto px-6">
            <p className="overline text-[#0077B3] mb-4">Latest Release</p>
            <div className="grid-border-card p-8">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-8 h-8 text-[#0077B3]" />
                <span className="text-[#0077B3] text-sm font-bold">CRN MSP 500, 2026</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>
                Veracity Technologies Named to CRN&apos;s 2026 MSP 500 for Managed IT and Cybersecurity
              </h2>
              <p className="text-[#94a8be] leading-relaxed mb-6">
                Minnetonka-based MSP recognized by CRN for delivering managed IT services, cybersecurity, and compliance IT support to regulated industries across Minnesota and the Twin Cities. The CRN list was published online on February 11, 2026, and the press release followed on May 7, 2026. <a href="https://www.crn.com/rankings-and-lists/msp2026-details?c=384" target="_blank" rel="noopener noreferrer" className="text-[#0077B3] hover:underline">View the CRN listing</a>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Newspaper className="w-5 h-5 text-[#0077B3] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-bold text-2xl">77 publications</p>
                    <p className="text-[#94a8be] text-sm leading-relaxed">News partner reprints carried this announcement across the EIN Presswire network.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Radio className="w-5 h-5 text-[#0077B3] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-bold text-2xl">29 channels</p>
                    <p className="text-[#94a8be] text-sm leading-relaxed">Industry newswires distributed the release, including financial, banking, and global markets channels.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24" aria-label="MSP 501 recognition">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid-border-card p-8">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-8 h-8 text-[#0077B3]" />
                <span className="text-[#0077B3] text-sm font-bold">MSP 501, 2026</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>
                Veracity Technologies Named to the 2026 MSP 501
              </h2>
              <p className="text-[#94a8be] leading-relaxed">
                Veracity Technologies, based in Minnetonka, Minnesota, was named to the 2026 MSP 501 from MSP Summit, part of the Channel Partners portfolio. <a href="https://themspsummit.com/article/2026-msp-501-from-301-to-400/" target="_blank" rel="noopener noreferrer" className="text-[#0077B3] hover:underline">View the official MSP 501 listing</a>.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-24" aria-label="Featured coverage">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Featured Coverage</h2>
            <p className="text-[#94a8be] leading-relaxed mb-6">
              Selected publications and regional newswires carrying this announcement. The full list spans 77 publications and 29 EIN newswire channels.
            </p>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_OUTLETS.map((outlet) => (
                <span key={outlet} className="text-sm text-[#94a8be] border border-white/10 px-3 py-1.5">{outlet}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32" aria-label="Get in touch">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Talk to the Team Behind the Recognition</h2>
            <p className="text-[#94a8be] leading-relaxed max-w-2xl mx-auto mb-8">
              Find out what a CRN 2026 Managed Service Provider 500 provider, named to the 2026 MSP 501, can do for your business. Start with a free business technology assessment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-[#0077B3] hover:bg-[#00639a] text-white">
                <Link to="/business-technology-assessment#start">Free Business Technology Assessment <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
              <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
