import { stringifyJsonLd } from "@/lib/jsonLd";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Lock, Server, FileCheck, Eye, Clock, GraduationCap, Users, Award, Phone, ArrowRight, ChevronLeft, CheckCircle } from "lucide-react";
import { Button } from "../../components/ui/button";
import Breadcrumbs from "../../components/Breadcrumbs";
import { useAssessmentCompleted } from "../../lib/assessmentCompletion";

const PRINCIPLES = [
  {
    icon: Lock,
    title: "Security",
    text: "Security is at the heart of SOC 2 compliance. It ensures that your data is protected from unauthorized access, whether it is physical or digital.",
    practice: "We deploy advanced firewalls, encryption, multi-factor authentication, and intrusion detection systems to keep your systems and data safe.",
  },
  {
    icon: Server,
    title: "Availability",
    text: "Your business relies on always-on access to critical systems. SOC 2 Availability ensures that your IT infrastructure is operational and ready when you need it.",
    practice: "We implement 24/7 system monitoring, redundancy, and comprehensive disaster recovery plans to ensure your systems stay online with minimal downtime.",
  },
  {
    icon: FileCheck,
    title: "Processing Integrity",
    text: "The integrity of your data is critical for making informed decisions and running your operations smoothly.",
    practice: "We continuously monitor and audit our systems to ensure data is processed accurately, completely, and without delay, so you can trust the information you are working with.",
  },
  {
    icon: Eye,
    title: "Confidentiality",
    text: "Confidentiality protects your sensitive data from being accessed by unauthorized individuals.",
    practice: "Veracity Technologies employs strict access controls, data encryption, and regular audits to ensure that your proprietary and sensitive information remains confidential and secure.",
  },
  {
    icon: Users,
    title: "Privacy",
    text: "Privacy safeguards ensure that personal information is collected, used, and disposed of in accordance with strict privacy laws and regulations.",
    practice: "We adhere to stringent privacy practices, ensuring compliance with regulations such as CCPA and HIPAA, giving you confidence that personal data is handled appropriately.",
  },
];

const HOW_WE_ENSURE = [
  {
    icon: Award,
    title: "Annual Audits",
    text: "We undergo audits each year to confirm that our security and operational controls meet SOC 2 standards. These audits are available to our clients upon request, so you can be confident in our ongoing commitment to protecting your data.",
  },
  {
    icon: ShieldCheck,
    title: "Comprehensive Security Framework",
    text: "Our multi-layered approach to security includes encryption, access management, regular penetration testing, and strict data handling protocols. This ensures that your data is protected at all times, whether it is at rest or in transit.",
  },
  {
    icon: Clock,
    title: "Proactive Monitoring and Incident Response",
    text: "We provide 24/7 monitoring of your IT systems to identify potential security threats before they become problems. If an issue arises, we act quickly using our established incident response plan to minimize any impact on your business.",
  },
  {
    icon: GraduationCap,
    title: "Employee Training and Awareness",
    text: "At Veracity Technologies, we believe that security is not just about technology, it is also about people. That is why we provide regular security awareness training to our entire team, ensuring they understand best practices for handling sensitive data and mitigating potential risks.",
  },
  {
    icon: Users,
    title: "Vendor and Partner Management",
    text: "We work only with SOC 2 compliant vendors and partners, ensuring that everyone in our supply chain upholds the same high standards we do. This means that your data is protected at every stage, from our systems to those of our partners.",
  },
];

const BENEFITS = [
  { title: "Stronger Security", text: "With SOC 2 compliance, you can trust that your data is protected by industry-leading security protocols." },
  { title: "Improved System Availability", text: "Our proactive monitoring and redundant systems ensure minimal downtime, keeping your business running smoothly." },
  { title: "Regulatory Assurance", text: "SOC 2 compliance helps ensure that your business remains aligned with industry regulations, reducing the risk of non-compliance." },
  { title: "Trust and Transparency", text: "We believe in open communication with our clients, providing regular reports and updates on the security and performance of your IT systems." },
];

export default function SOC2Compliance() {
  // The "Book a Free Discovery Call" button only renders after the visitor
  // has completed an assessment or submitted a form.
  const completed = useAssessmentCompleted();
  useEffect(() => {
    const title = "SOC 2 Compliance | Veracity Technologies";
    const desc = "Veracity Technologies is SOC 2 compliant. Learn what SOC 2 is, the five trust service principles, and how we protect your business data in Minnetonka, MN.";
    const url = "https://www.veracitytechmn.com/soc-2-compliance";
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
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="soc2-compliance-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "SOC 2 Compliance - Veracity Technologies",
        description: "Veracity Technologies is SOC 2 compliant. Learn what SOC 2 is, the five trust service principles, and how we protect your business data.",
        url: "https://www.veracitytechmn.com/soc-2-compliance",
        publisher: { "@type": "Organization", name: "Veracity Technologies" },
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
          { "@type": "ListItem", position: 2, name: "SOC 2 Compliance", item: "https://www.veracitytechmn.com/soc-2-compliance" },
        ],
      }) }} />

      <nav className="bg-[#003B71]/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-white font-bold text-xl tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
            VERACITY<span className="text-[#0077B3]"> TECHNOLOGIES</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" data-testid="soc2-nav-home" className="text-[#94a8be] hover:text-white text-sm transition-colors flex items-center gap-1">
              <ChevronLeft className="w-3 h-3" /> Home
            </Link>
            <a href="tel:9529417333" className="flex items-center gap-2 text-[#94a8be] hover:text-white text-sm">
              <Phone className="w-4 h-4" /> (952) 941-7333
            </a>
          </div>
        </div>
      </nav>

      <main role="main">
        <section className="py-24 lg:py-32" aria-label="SOC 2 compliance overview">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex justify-center">
              <Breadcrumbs items={[{ label: "SOC 2 Compliance" }]} />
            </div>
            <p className="overline text-[#0077B3] mb-4 text-center">SOC 2 Compliance</p>
            <h1 data-testid="soc2-headline" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white mb-6 text-center" style={{ fontFamily: "Outfit" }}>
              Why It Matters and How Veracity Technologies Protects Your Business
            </h1>
            <p className="text-base md:text-lg text-[#94a8be] leading-relaxed max-w-3xl mx-auto text-center">
              At Veracity Technologies, we understand that in today&apos;s digital world, security and trust are critical to your business. That is why we have taken steps to ensure that we meet the highest standards of data protection and operational integrity. SOC 2 (System and Organization Controls 2) is a leading compliance standard for service providers, ensuring that your data is secure, confidential, and available when you need it most.
            </p>
            <p className="text-base md:text-lg text-[#94a8be] leading-relaxed max-w-3xl mx-auto text-center mt-4">
              Our commitment to SOC 2 compliance is a reflection of our dedication to keeping your business running smoothly while protecting your sensitive information from unauthorized access and potential threats.
            </p>
          </div>
        </section>

        <section className="pb-24" aria-label="What is SOC 2 compliance">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>What is SOC 2 Compliance?</h2>
            <p className="text-[#94a8be] leading-relaxed mb-4">
              SOC 2, developed by the American Institute of CPAs (AICPA), sets a rigorous standard for managing customer data. It is built around five key principles: Security, Availability, Processing Integrity, Confidentiality, and Privacy. For Managed Service Providers (MSPs) like Veracity Technologies, SOC 2 compliance demonstrates that we follow best practices in ensuring the security, privacy, and reliability of our services.
            </p>
            <h2 className="text-3xl font-bold text-white mb-4 mt-12" style={{ fontFamily: "Outfit, sans-serif" }}>Why is SOC 2 Compliance Important?</h2>
            <p className="text-[#94a8be] leading-relaxed mb-6">
              Working with an MSP that prioritizes SOC 2 compliance offers your business several critical benefits:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="grid-border-card p-6">
                <ShieldCheck className="w-6 h-6 text-[#0077B3] mb-3" />
                <h3 className="text-white font-bold mb-2">Enhanced Security</h3>
                <p className="text-[#94a8be] text-sm leading-relaxed">Veracity Technologies ensures that your data is always protected from cyber threats, breaches, or unauthorized access.</p>
              </div>
              <div className="grid-border-card p-6">
                <FileCheck className="w-6 h-6 text-[#0077B3] mb-3" />
                <h3 className="text-white font-bold mb-2">Regulatory Compliance</h3>
                <p className="text-[#94a8be] text-sm leading-relaxed">If your business operates in a regulated industry, such as engineering, healthcare, or finance, SOC 2 compliance can help you meet industry-specific regulations.</p>
              </div>
              <div className="grid-border-card p-6">
                <CheckCircle className="w-6 h-6 text-[#0077B3] mb-3" />
                <h3 className="text-white font-bold mb-2">Reduced Risk</h3>
                <p className="text-[#94a8be] text-sm leading-relaxed">We implement advanced security controls and processes, reducing the risk of costly incidents like data breaches or downtime.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24" aria-label="The five trust service principles">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>The Five Trust Service Principles of SOC 2 Compliance</h2>
            <p className="text-[#94a8be] leading-relaxed mb-8 max-w-3xl">
              At Veracity Technologies, we uphold all five SOC 2 trust principles to give you peace of mind when it comes to managing your IT and data.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRINCIPLES.map((p, i) => (
                <div key={p.title} className="grid-border-card p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <p.icon className="w-6 h-6 text-[#0077B3]" />
                    <span className="text-[#0077B3] text-sm font-bold">{i + 1}. {p.title}</span>
                  </div>
                  <p className="text-[#94a8be] text-sm leading-relaxed mb-3">{p.text}</p>
                  <p className="text-white text-sm leading-relaxed"><strong>Our approach:</strong> {p.practice}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24" aria-label="How Veracity ensures SOC 2 compliance">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>How Veracity Technologies Ensures SOC 2 Compliance</h2>
            <p className="text-[#94a8be] leading-relaxed mb-8">
              SOC 2 compliance at Veracity Technologies is not a one-time certification, it is a continuous process. Here is how we ensure ongoing compliance to protect your business:
            </p>
            <div className="space-y-6">
              {HOW_WE_ENSURE.map((item) => (
                <div key={item.title} className="grid-border-card p-6 flex gap-4">
                  <item.icon className="w-6 h-6 text-[#0077B3] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-white font-bold mb-2">{item.title}</h3>
                    <p className="text-[#94a8be] text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24" aria-label="Benefits of choosing Veracity">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-8" style={{ fontFamily: "Outfit, sans-serif" }}>The Benefits of Choosing Veracity Technologies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BENEFITS.map((b) => (
                <div key={b.title} className="grid-border-card p-6">
                  <h3 className="text-white font-bold mb-2">{b.title}</h3>
                  <p className="text-[#94a8be] text-sm leading-relaxed">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32" aria-label="Get started">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Get Started with SOC 2 Compliant IT Services Today</h2>
            <p className="text-[#94a8be] leading-relaxed max-w-2xl mx-auto mb-8">
              At Veracity Technologies, we are proud of our SOC 2 compliance and the security, reliability, and trust it brings to our clients. Contact us today to learn how Veracity Technologies can help secure your business and streamline your IT operations with our SOC 2 compliant services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-[#0077B3] hover:bg-[#00639a] text-white">
                <Link to="/contact">Contact Us <ArrowRight className="w-4 h-4 ml-2" /></Link>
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
