import { stringifyJsonLd } from "@/lib/jsonLd";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Gift, TrendingUp, Headphones, BadgeCheck, ShieldCheck, Phone, ArrowRight, ChevronLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import Breadcrumbs from "../../components/Breadcrumbs";

const PROGRAM_PERKS = [
  { icon: TrendingUp, title: "Enhanced Productivity", text: "Quick resolutions that maximize computer uptime for the business you refer." },
  { icon: Headphones, title: "Nonstop Assistance", text: "A support team that answers fast and stays with an issue until it is resolved." },
  { icon: BadgeCheck, title: "No Hidden Charges", text: "Straightforward, flat-rate pricing with no surprise bills for the people you send our way." },
];

const KEY_BENEFITS = [
  { title: "Peace of mind", text: "We take care of their daily IT operations, so they can focus on running their business." },
  { title: "Increased productivity", text: "Quick resolutions maximize computer uptime and keep their team working." },
  { title: "Improved business security", text: "Advanced cybersecurity tools and proactive monitoring protect their business around the clock." },
];

export default function ReferralProgram() {
  useEffect(() => {
    const title = "Referral Program | Veracity Technologies";
    const desc = "Know someone who needs worry-free IT? Refer them to Veracity Technologies and help them enjoy secure, productive technology.";
    const url = "https://www.veracitytechmn.com/referral-program";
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
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="referral-program-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Referral Program - Veracity Technologies",
        description: "Know someone who needs worry-free IT? Refer them to Veracity Technologies and help them enjoy secure, productive technology.",
        url: "https://www.veracitytechmn.com/referral-program",
        publisher: { "@type": "Organization", name: "Veracity Technologies" },
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
          { "@type": "ListItem", position: 2, name: "Referral Program", item: "https://www.veracitytechmn.com/referral-program" },
        ],
      }) }} />

      <nav className="bg-[#003B71]/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-white font-bold text-xl tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
            VERACITY<span className="text-[#0077B3]"> TECHNOLOGIES</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" data-testid="referral-nav-home" className="text-[#94a8be] hover:text-white text-sm transition-colors flex items-center gap-1">
              <ChevronLeft className="w-3 h-3" /> Home
            </Link>
            <a href="tel:9529417333" className="flex items-center gap-2 text-[#94a8be] hover:text-white text-sm">
              <Phone className="w-4 h-4" /> (952) 941-7333
            </a>
          </div>
        </div>
      </nav>

      <main role="main">
        <section className="py-24 lg:py-32" aria-label="Referral program overview">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex justify-center">
              <Breadcrumbs items={[{ label: "Referral Program" }]} />
            </div>
            <p className="overline text-[#0077B3] mb-4 text-center">Referral Program</p>
            <h1 data-testid="referral-headline" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white mb-6 text-center" style={{ fontFamily: "Outfit" }}>
              Is Your Friend or Colleague Searching for Affordable, Cutting-Edge IT?
            </h1>
            <p className="text-base md:text-lg text-[#94a8be] leading-relaxed max-w-2xl mx-auto text-center">
              Refer them to us. If you know someone who is worried about any aspect of their business technology, do them a favor and put them in touch with us.
            </p>
          </div>
        </section>

        <section className="pb-24" aria-label="What referrals get">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROGRAM_PERKS.map((perk) => (
                <div key={perk.title} className="grid-border-card p-6 text-center">
                  <perk.icon className="w-8 h-8 text-[#0077B3] mx-auto mb-4" />
                  <h2 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>{perk.title}</h2>
                  <p className="text-[#94a8be] text-sm leading-relaxed">{perk.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24" aria-label="Recommend Veracity">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid-border-card p-8">
              <div className="flex items-center gap-3 mb-4">
                <Gift className="w-8 h-8 text-[#0077B3]" />
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "Outfit, sans-serif" }}>Recommend Partners, Associates, or Professional Contacts</h2>
              </div>
              <p className="text-[#94a8be] leading-relaxed mb-8">
                Recommend partners, associates, or professional contacts to us so you can help them enjoy worry-free IT and reap some rewards for yourself.
              </p>
              <h3 className="text-white font-bold mb-4">Tell your friends about the key benefits Veracity Technologies brings to your business:</h3>
              <div className="space-y-4">
                {KEY_BENEFITS.map((b) => (
                  <div key={b.title} className="flex gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#0077B3] flex-shrink-0 mt-0.5" />
                    <p className="text-[#94a8be] text-sm leading-relaxed">
                      <strong className="text-white">{b.title}</strong> - {b.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32" aria-label="Make a referral">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Ready to Make an Introduction?</h2>
            <p className="text-[#94a8be] leading-relaxed max-w-2xl mx-auto mb-8">
              Put us in touch with the business you have in mind. Call us or send a message and we will take it from there.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-[#0077B3] hover:bg-[#00639a] text-white">
                <Link to="/contact">Make a Referral <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
              <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10">
                <a href="tel:9529417333">Call (952) 941-7333</a>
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
