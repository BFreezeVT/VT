import { stringifyJsonLd } from "@/lib/jsonLd";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Phone, ArrowRight, ChevronLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import Breadcrumbs from "../../components/Breadcrumbs";
import coreServicesData from "../../data/coreServicesData";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

const shieldGeometry = [
  { points: "40,20 200,20 200,140 40,140", numberX: 120, numberY: 88, fill: "#0077B3" },
  { points: "200,20 360,20 360,140 200,140", numberX: 280, numberY: 88, fill: "#1e6bb8" },
  { points: "40,140 200,140 200,260 40,260", numberX: 120, numberY: 208, fill: "#0f5e8c" },
  { points: "200,140 360,140 360,260 200,260", numberX: 280, numberY: 208, fill: "#2a7fbe" },
  { points: "40,260 200,260 200,440", numberX: 146, numberY: 328, fill: "#0a4a73" },
  { points: "200,260 360,260 200,440", numberX: 254, numberY: 328, fill: "#3598cf" },
];

export default function ServicesHub() {
  const [activeSegment, setActiveSegment] = useState(null);

  const shieldSegments = [
    ...coreServicesData.map((service) => ({
      key: service.slug,
      name: service.name,
      to: `/services/${service.slug}`,
      testid: `shield-segment-${service.slug}`,
      ariaLabel: `Explore ${service.name}`,
    })),
    {
      key: "ai-as-a-service",
      name: "AI as a Service",
      to: "/ai-readiness-assessment#start",
      testid: "shield-segment-ai-as-a-service",
      ariaLabel: "AI as a Service: start with the AI Readiness Assessment",
    },
  ].map((segment, index) => ({ ...segment, ...shieldGeometry[index] }));

  const renderShieldLabel = (segment, alignRight) => {
    const isActive = activeSegment === segment.key;
    return (
      <Link
        key={segment.key}
        to={segment.to}
        aria-label={segment.ariaLabel}
        onMouseEnter={() => setActiveSegment(segment.key)}
        onMouseLeave={() => setActiveSegment(null)}
        onFocus={() => setActiveSegment(segment.key)}
        onBlur={() => setActiveSegment(null)}
        className={`group block py-3 transition-colors ${
          alignRight
            ? "lg:text-right lg:border-r-2 lg:pr-5 border-l-2 pl-5 lg:border-l-0 lg:pl-0"
            : "border-l-2 pl-5"
        } ${isActive ? "border-[#e8a33d]" : "border-white/15"}`}
      >
        <span className={`block text-xs font-bold tracking-[0.18em] mb-1 ${isActive ? "text-[#e8a33d]" : "text-[#0077B3]"}`}>
          {String(shieldSegments.indexOf(segment) + 1).padStart(2, "0")}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 font-bold text-base leading-snug transition-colors ${
            alignRight ? "lg:flex-row-reverse" : ""
          } ${isActive ? "text-[#e8a33d]" : "text-white"}`}
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          {segment.name}
          <ArrowRight className={`w-4 h-4 shrink-0 ${alignRight ? "lg:rotate-180" : ""}`} aria-hidden="true" />
        </span>
      </Link>
    );
  };

  useEffect(() => {
    const title = "Our Services | Veracity Technologies";
    const desc = "Managed IT services, cybersecurity, disaster recovery, IT consulting and vCIO, compliance services, and AI as a Service from Veracity Technologies in Minnetonka, MN.";
    const url = "https://www.veracitytechmn.com/services";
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
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="services-hub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Our Services - Veracity Technologies",
        description: "Managed IT services, cybersecurity, disaster recovery, IT consulting and vCIO, compliance services, and AI as a Service from Veracity Technologies in Minnetonka, MN.",
        url: "https://www.veracitytechmn.com/services",
        publisher: { "@type": "Organization", name: "Veracity Technologies" },
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://www.veracitytechmn.com/services" },
        ],
      }) }} />

      <SiteHeader />

      <main role="main">
        <section className="py-24 lg:py-32" aria-label="Services overview">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex justify-center">
              <Breadcrumbs items={[{ label: "Services" }]} />
            </div>
            <p className="overline text-[#0077B3] mb-4 text-center">Our Services</p>
            <h1 data-testid="services-heading" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white mb-6 text-center" style={{ fontFamily: "Outfit" }}>
              Managed IT and Cybersecurity, Built for Your Business
            </h1>
            <p className="text-base md:text-lg text-[#94a8be] leading-relaxed max-w-3xl mx-auto text-center">
              Six service areas, one team that knows your environment. Managed IT, cybersecurity, disaster recovery, strategic consulting, compliance, and AI as a Service keep Twin Cities businesses secure, compliant, and running.
            </p>
          </div>
        </section>

        <section className="pb-20" aria-label="Six services, one shield">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "Outfit, sans-serif" }}>
                Six Services. One Shield.
              </h2>
              <p className="text-[#94a8be] leading-relaxed max-w-2xl mx-auto">
                Select a segment to explore that service area.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-10 items-stretch">
              <div className="order-2 lg:order-1 flex flex-col justify-around gap-2 lg:py-8">
                {shieldSegments.filter((_, index) => index % 2 === 0).map((segment) => renderShieldLabel(segment, true))}
              </div>
              <div className="order-1 lg:order-2 flex items-center justify-center">
                <svg
                  viewBox="0 0 400 460"
                  role="group"
                  aria-label="Shield diagram with six clickable service segments"
                  className="w-full max-w-[340px] sm:max-w-[400px] h-auto"
                >
                  {shieldSegments.map((segment, index) => {
                    const isActive = activeSegment === segment.key;
                    return (
                      <Link
                        key={segment.key}
                        to={segment.to}
                        data-testid={segment.testid}
                        aria-label={segment.ariaLabel}
                        onMouseEnter={() => setActiveSegment(segment.key)}
                        onMouseLeave={() => setActiveSegment(null)}
                        onFocus={() => setActiveSegment(segment.key)}
                        onBlur={() => setActiveSegment(null)}
                        className="cursor-pointer outline-none"
                      >
                        <polygon
                          points={segment.points}
                          fill={isActive ? "#e8a33d" : segment.fill}
                          stroke="#1c2f4a"
                          strokeWidth="6"
                          strokeLinejoin="miter"
                          style={{ transition: "fill 200ms ease" }}
                        />
                        <text
                          x={segment.numberX}
                          y={segment.numberY}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontFamily="Outfit, sans-serif"
                          fontSize="30"
                          fontWeight="800"
                          fill={isActive ? "#0a1220" : "#ffffff"}
                          style={{ transition: "fill 200ms ease", pointerEvents: "none" }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </text>
                      </Link>
                    );
                  })}
                </svg>
              </div>
              <div className="order-3 flex flex-col justify-around gap-2 lg:py-8">
                {shieldSegments.filter((_, index) => index % 2 === 1).map((segment) => renderShieldLabel(segment, false))}
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24" aria-label="All services">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreServicesData.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  data-testid={`service-card-${service.slug}`}
                  className="grid-border-card p-6 group hover:border-[#0077B3] transition-colors block"
                >
                  <p className="overline text-[#0077B3] text-[10px] mb-3">Veracity Services</p>
                  <h2 className="text-white font-bold text-lg mb-2 group-hover:text-[#0077B3] transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>
                    {service.name}
                  </h2>
                  <p className="text-[#94a8be] text-sm leading-relaxed mb-4 line-clamp-3">
                    {service.subhead}
                  </p>
                  <div className="flex items-center gap-1 text-[#0077B3] text-sm font-medium group-hover:text-white transition-colors">
                    View {service.name} <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
              <Link
                to="/ai-readiness-assessment#start"
                data-testid="service-card-ai-as-a-service"
                className="grid-border-card p-6 group hover:border-[#0077B3] transition-colors block"
              >
                <p className="overline text-[#0077B3] text-[10px] mb-3">Veracity Services</p>
                <h2 className="text-white font-bold text-lg mb-2 group-hover:text-[#0077B3] transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>
                  AI as a Service
                </h2>
                <p className="text-[#94a8be] text-sm leading-relaxed mb-4 line-clamp-3">
                  Four clear offerings: AI Readiness Assessment, AI governance and policy, Microsoft Copilot readiness, and AI automation and adoption.
                </p>
                <div className="flex items-center gap-1 text-[#0077B3] text-sm font-medium group-hover:text-white transition-colors">
                  Start with the AI Readiness Assessment <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32" aria-label="Not sure where to start">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Not Sure Where to Start?</h2>
            <p className="text-[#94a8be] leading-relaxed max-w-2xl mx-auto mb-8">
              Take an assessment. In a few minutes you will see where you stand and which services would make the biggest difference. Results appear on screen immediately, with no sales call required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-[#0077B3] hover:bg-[#00639a] text-white">
                <Link to="/business-technology-assessment#start">Business Technology Assessment <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
              <Button asChild className="bg-[#0077B3] hover:bg-[#00639a] text-white">
                <Link to="/ai-readiness-assessment#start">AI Readiness Assessment <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
