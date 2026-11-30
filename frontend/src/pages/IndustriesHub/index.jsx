import { stringifyJsonLd } from "@/lib/jsonLd";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, ArrowRight, ChevronLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import Breadcrumbs from "../../components/Breadcrumbs";
import industryData from "../../data/industryData";

const INDUSTRY_SLUGS = [
  "financial-it-support",
  "construction-it-support",
  "manufacturing-it-support",
  "high-compliance-it-support",
];

export default function IndustriesHub() {
  useEffect(() => {
    const title = "Industries We Serve | Veracity Technologies";
    const desc = "IT support and cybersecurity for financial services, construction, manufacturing, and high-compliance industries across the Twin Cities.";
    const url = "https://www.veracitytechmn.com/industries";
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

  const industries = industryData.filter((ind) => INDUSTRY_SLUGS.includes(ind.slug));

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="industries-hub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Industries We Serve - Veracity Technologies",
        description: "IT support and cybersecurity for financial services, construction, manufacturing, and high-compliance industries across the Twin Cities.",
        url: "https://www.veracitytechmn.com/industries",
        publisher: { "@type": "Organization", name: "Veracity Technologies" },
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
          { "@type": "ListItem", position: 2, name: "Industries", item: "https://www.veracitytechmn.com/industries" },
        ],
      }) }} />

      <nav className="bg-[#003B71]/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-white font-bold text-xl tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
            VERACITY<span className="text-[#0077B3]"> TECHNOLOGIES</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" data-testid="industries-nav-home" className="text-[#94a8be] hover:text-white text-sm transition-colors flex items-center gap-1">
              <ChevronLeft className="w-3 h-3" /> Home
            </Link>
            <a href="tel:9529417333" className="flex items-center gap-2 text-[#94a8be] hover:text-white text-sm">
              <Phone className="w-4 h-4" /> (952) 941-7333
            </a>
          </div>
        </div>
      </nav>

      <main role="main">
        <section className="py-24 lg:py-32" aria-label="Industries overview">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex justify-center">
              <Breadcrumbs items={[{ label: "Industries" }]} />
            </div>
            <p className="overline text-[#0077B3] mb-4 text-center">Industries We Serve</p>
            <h1 data-testid="industries-heading" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white mb-6 text-center" style={{ fontFamily: "Outfit" }}>
              IT Built for the Way Your Industry Actually Works
            </h1>
            <p className="text-base md:text-lg text-[#94a8be] leading-relaxed max-w-3xl mx-auto text-center">
              Generic IT support does not cut it when your industry has its own regulations, software, and risks. We specialize in the four industries where Twin Cities businesses need deep expertise, not generalists.
            </p>
          </div>
        </section>

        <section className="pb-24" aria-label="All industries">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {industries.map((industry) => (
                <Link
                  key={industry.slug}
                  to={`/industries/${industry.slug}`}
                  data-testid={`industry-card-${industry.slug}`}
                  className="grid-border-card p-6 group hover:border-[#0077B3] transition-colors block"
                >
                  <p className="overline text-[#0077B3] text-[10px] mb-3">Veracity Industries</p>
                  <h2 className="text-white font-bold text-lg mb-2 group-hover:text-[#0077B3] transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>
                    {industry.name}
                  </h2>
                  <p className="text-[#94a8be] text-sm leading-relaxed mb-4 line-clamp-3">
                    {industry.subhead}
                  </p>
                  <div className="flex items-center gap-1 text-[#0077B3] text-sm font-medium group-hover:text-white transition-colors">
                    View {industry.name} <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32" aria-label="Find your fit">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Your Industry Has Its Own Rules. Your IT Should Follow Them.</h2>
            <p className="text-[#94a8be] leading-relaxed max-w-2xl mx-auto mb-8">
              Take the free business technology assessment and see how your current setup holds up against what your industry actually requires.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-[#0077B3] hover:bg-[#00639a] text-white">
                <Link to="/business-technology-assessment">Free Business Technology Assessment <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
              <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#003B71] border-t border-[#00325f] py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#94a8be]/60 text-xs">
            &copy; {new Date().getFullYear()} Veracity Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-[#94a8be]">
            <a href="tel:9529417333" className="hover:text-white transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3" /> (952) 941-7333
            </a>
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
