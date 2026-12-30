import { Monitor, Shield, RefreshCw, Lightbulb, FileCheck, Brain, ArrowRight, HardHat, CreditCard, Server, HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";


const services = [
  {
    icon: Monitor,
    title: "Managed IT Services",
    outcome: "Improved productivity, system visibility, and operational efficiency.",
    features: ["24/7 monitoring and help desk", "Dedicated account manager", "Proactive issue prevention", "Under 5-minute response time", "AI-enhanced automation"],
    link: "/services/managed-it-services",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    outcome: "Risk reduction, operational resilience, and threat prevention.",
    features: ["Endpoint detection and response", "Email security and phishing prevention", "Zero-trust access architecture", "AI-powered threat detection", "Security awareness training"],
    link: "/services/cybersecurity-services",
  },
  {
    icon: RefreshCw,
    title: "Disaster Recovery",
    outcome: "Business continuity, tested backups, and rapid recovery.",
    features: ["Automated backup verification", "Tested recovery procedures", "Cloud and hybrid recovery", "Ransomware recovery planning", "Recovery time under 4 hours"],
    link: "/services/disaster-recovery-business-continuity",
  },
  {
    icon: Lightbulb,
    title: "IT Consulting & vCIO",
    outcome: "Strategic technology planning aligned to business goals.",
    features: ["Quarterly business reviews", "Technology roadmapping", "Budget planning and optimization", "Vendor management", "AI readiness assessments"],
    link: "/services/it-consulting-vcio",
  },
  {
    icon: FileCheck,
    title: "Compliance Services",
    outcome: "Reducing exposure while supporting growth.",
    features: ["SOC 2", "CMMC / NIST 800-171", "HIPAA / PCI-DSS", "Audit preparation and evidence", "Continuous compliance monitoring"],
    link: "/services/compliance-services",
  },
  {
    icon: Brain,
    title: "AI as a Service",
    outcome: "AI readiness, governance, Copilot, and automation, done safely.",
    features: ["AI Readiness Assessment", "AI governance and policy", "Microsoft Copilot readiness", "Workflow automation and adoption"],
    link: "/ai-readiness-assessment#start",
  },
];

export default function CoreServices() {
  return (
    <section
      id="core-services"
      data-testid="core-services-section"
      aria-label="Managed IT services, cybersecurity, disaster recovery, IT consulting, and compliance services in Minneapolis"
      className="py-14 lg:py-20 bg-[#e0ebf4] light-zone relative overflow-hidden"
    >
      <img src="/images/logo-circle-300.webp" alt="" aria-hidden="true" loading="lazy" width={300} height={300} className="absolute -right-20 top-1/2 -translate-y-1/2 w-[500px] h-[500px] object-contain opacity-[0.05] brightness-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="relative flex items-center justify-center mb-10">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/15"></div></div>
          <span className="relative bg-[#1c2f4a]/80 backdrop-blur-sm px-8 py-1.5 rounded text-[#5cc0e8] text-xl font-extrabold uppercase tracking-[0.15em]">Our Services</span>
        </div>

        <div className="text-center mb-12">
          <h2
            data-testid="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1c2f4a] mb-4"
            style={{ fontFamily: "Outfit" }}
          >
            Managed IT &amp; Cybersecurity Services
          </h2>
          <p className="text-[#3a5068] text-base max-w-2xl mx-auto">
            The core services your business depends on - delivered with AI-enhanced automation, proactive monitoring, and dedicated expertise.
          </p>
        </div>

        {/* Services grid - 3 top, 2 bottom centered */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          {services.slice(0, 3).map((svc, i) => (
            <Link
              key={svc.title}
              to={svc.link}
              data-testid={`core-service-${i}`}
              className="group p-6 rounded-lg border border-[#1c2f4a]/10 bg-white/60 hover:border-[#0077B3]/40 hover:bg-white transition-all duration-300 hover:-translate-y-1 block"
            >
              <svc.icon className="w-8 h-8 text-[#0077B3] mb-4" />
              <h3 className="text-[#1c2f4a] font-bold text-lg mb-2" style={{ fontFamily: "Outfit" }}>{svc.title}</h3>
              <p className="text-[#0077B3] text-sm font-medium mb-4">{svc.outcome}</p>
              <ul className="space-y-2.5 mb-4">
                {svc.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[#3a5068] text-sm leading-snug">
                    <span className="text-[#0077B3] mt-0.5 flex-shrink-0">&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>
              <span className="text-[#0077B3] text-sm font-semibold inline-flex items-center gap-1 group-hover:text-[#1c2f4a] transition-colors">
                Learn more <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {services.slice(3, 6).map((svc, i) => (
            <Link
              key={svc.title}
              to={svc.link}
              data-testid={`core-service-${i + 3}`}
              className="group p-6 rounded-lg border border-[#1c2f4a]/10 bg-white/60 hover:border-[#0077B3]/40 hover:bg-white transition-all duration-300 hover:-translate-y-1 block"
            >
              <svc.icon className="w-8 h-8 text-[#0077B3] mb-4" />
              <h3 className="text-[#1c2f4a] font-bold text-lg mb-2" style={{ fontFamily: "Outfit" }}>{svc.title}</h3>
              <p className="text-[#0077B3] text-sm font-medium mb-4">{svc.outcome}</p>
              <ul className="space-y-2.5 mb-4">
                {svc.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[#3a5068] text-sm leading-snug">
                    <span className="text-[#0077B3] mt-0.5 flex-shrink-0">&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>
              <span className="text-[#0077B3] text-sm font-semibold inline-flex items-center gap-1 group-hover:text-[#1c2f4a] transition-colors">
                Learn more <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>

        {/* Compliance strip - folded in from the former standalone Compliance section */}
        <div id="compliance" data-testid="compliance-strip" className="border-t border-[#1c2f4a]/10 pt-10">
          <h3 className="text-center text-[#1c2f4a] font-bold text-xl mb-2" style={{ fontFamily: "Outfit" }}>
            Compliance that supports growth, not just audits.
          </h3>
          <p className="text-center text-[#3a5068] text-sm max-w-2xl mx-auto mb-8">
            From CMMC to HIPAA to SOC 2, we build compliance into your systems so you are always audit-ready, reducing exposure while keeping your business moving forward.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {[
              { icon: Shield, title: "CMMC", link: "/resources/cmmc-compliance-guide-defense-contractors" },
              { icon: FileCheck, title: "ISO 27001", link: "/resources/what-is-iso-27001" },
              { icon: HeartPulse, title: "HIPAA", link: "/resources/hipaa-compliance-small-healthcare-practices" },
              { icon: HardHat, title: "OSHA", link: "/resources/what-is-osha-digital-recordkeeping-compliance" },
              { icon: CreditCard, title: "Payment Fraud Prevention" },
              { icon: Server, title: "BMS/IACS Security" },
            ].map((item) => {
              const inner = (
                <>
                  <item.icon className="w-6 h-6 text-[#0077B3] mx-auto mb-2" />
                  <p className="text-[#1c2f4a] font-semibold text-sm">{item.title}</p>
                </>
              );
              return item.link ? (
                <Link key={item.title} to={item.link} className="group hover:-translate-y-0.5 transition-transform">{inner}</Link>
              ) : (
                <div key={item.title}>{inner}</div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
