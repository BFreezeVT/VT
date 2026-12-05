import { stringifyJsonLd } from "@/lib/jsonLd";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Headphones, Phone, HelpCircle, Play, Award, ArrowRight, ChevronLeft, ArrowUpRight } from "lucide-react";
import { Button } from "../../components/ui/button";
import Breadcrumbs from "../../components/Breadcrumbs";
import { useAssessmentCompleted } from "../../lib/assessmentCompletion";

const SUPPORT_OPTIONS = [
  {
    icon: Headphones,
    title: "Support Portal",
    text: "Log in to the client support portal to open a ticket, check the status of an open request, or reach your support team.",
    linkLabel: "Enter Support Portal",
    href: "https://veracitytech.deskdirector.com",
    external: true,
  },
  {
    icon: Phone,
    title: "Phone Support",
    text: "Call us today and talk to a real person on our support team. We answer fast and resolve most issues on the first call.",
    linkLabel: "Call (952) 767-6111",
    href: "tel:9527676111",
    external: false,
  },
  {
    icon: HelpCircle,
    title: "Help Center",
    text: "Find answers, how-to guides, and self-service resources for the tools and systems we manage for your business.",
    linkLabel: "Access Help Center",
    href: "https://help.veracitytech.com",
    external: true,
  },
  {
    icon: Play,
    title: "VT TV",
    text: "Watch short videos from the Veracity team on security tips, technology explainers, and what is new in managed IT.",
    linkLabel: "Access VT TV",
    href: "https://www.youtube.com",
    external: true,
  },
];

export default function SupportCenter() {
  // The "Book a Free Discovery Call" button only renders after the visitor
  // has completed an assessment or submitted a form.
  const completed = useAssessmentCompleted();
  useEffect(() => {
    const title = "Support Center | Veracity Technologies";
    const desc = "Get support from Veracity Technologies: client support portal, phone support at (952) 767-6111, help center, and VT TV.";
    const url = "https://www.veracitytechmn.com/support-center";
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
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="support-center-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Support Center - Veracity Technologies",
        description: "Get support from Veracity Technologies: client support portal, phone support at (952) 767-6111, help center, and VT TV.",
        url: "https://www.veracitytechmn.com/support-center",
        publisher: { "@type": "Organization", name: "Veracity Technologies" },
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
          { "@type": "ListItem", position: 2, name: "Support Center", item: "https://www.veracitytechmn.com/support-center" },
        ],
      }) }} />

      <nav className="bg-[#003B71]/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-white font-bold text-xl tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
            VERACITY<span className="text-[#0077B3]"> TECHNOLOGIES</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" data-testid="support-nav-home" className="text-[#94a8be] hover:text-white text-sm transition-colors flex items-center gap-1">
              <ChevronLeft className="w-3 h-3" /> Home
            </Link>
            <a href="tel:9529417333" className="flex items-center gap-2 text-[#94a8be] hover:text-white text-sm">
              <Phone className="w-4 h-4" /> (952) 941-7333
            </a>
          </div>
        </div>
      </nav>

      <main role="main">
        <section className="py-24 lg:py-32" aria-label="Support center overview">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex justify-center">
              <Breadcrumbs items={[{ label: "Support Center" }]} />
            </div>
            <p className="overline text-[#0077B3] mb-4 text-center">Support Center</p>
            <h1 data-testid="support-headline" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white mb-6 text-center" style={{ fontFamily: "Outfit" }}>
              How Can We Help?
            </h1>
            <p className="text-base md:text-lg text-[#94a8be] leading-relaxed max-w-2xl mx-auto text-center">
              Existing client? Here are the fastest ways to reach our support team, open a ticket, or find an answer.
            </p>
            <p className="text-[#94a8be]/60 text-sm text-center mt-4">Support: (952) 767-6111 | Main: (952) 941-7333</p>
          </div>
        </section>

        <section className="pb-24" aria-label="Support options">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SUPPORT_OPTIONS.map((opt) => (
                <a
                  key={opt.title}
                  href={opt.href}
                  {...(opt.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid-border-card p-8 group hover:border-[#0077B3] transition-colors block"
                >
                  <opt.icon className="w-8 h-8 text-[#0077B3] mb-4" />
                  <h2 className="text-white font-bold text-xl mb-2 group-hover:text-[#0077B3] transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>
                    {opt.title}
                  </h2>
                  <p className="text-[#94a8be] text-sm leading-relaxed mb-4">{opt.text}</p>
                  <span className="inline-flex items-center gap-1 text-[#0077B3] text-sm font-medium group-hover:text-white transition-colors">
                    {opt.linkLabel} <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24" aria-label="Awards and recognition">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid-border-card p-8 flex flex-col sm:flex-row items-start gap-6">
              <Award className="w-8 h-8 text-[#0077B3] flex-shrink-0" />
              <div>
                <h2 className="text-white font-bold text-xl mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>Recognized Support, Recognized Results</h2>
                <p className="text-[#94a8be] text-sm leading-relaxed">
                  Veracity Technologies was named to the CRN MSP 500 in 2026 and earned the MSP 501 award as a top managed service provider. Our support team is part of why clients stay with us for years.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32" aria-label="Get in touch">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Not a Client Yet?</h2>
            <p className="text-[#94a8be] leading-relaxed max-w-2xl mx-auto mb-8">
              Elevate your IT infrastructure with Veracity Technologies. Contact us today to discover how our services can support and enhance your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-[#0077B3] hover:bg-[#00639a] text-white">
                <Link to="/contact">Get In Touch <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
              {completed && (
                <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  <Link to="/discovery-call">Book a Free Discovery Call</Link>
                </Button>
              )}
            </div>
            <p className="text-[#94a8be]/60 text-sm mt-6">Phone: (952) 941-7333 | 5929 Baker Rd, Suite 420, Minnetonka, MN 55345</p>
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
