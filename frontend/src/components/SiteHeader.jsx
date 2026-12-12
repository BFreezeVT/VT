import { useState } from "react";
import { Phone, Menu, X, ClipboardCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAssessmentCompleted } from "../lib/assessmentCompletion";

// One shared header for every page. Replaces the 26 copy-pasted nav bars the
// December 2026 UX audit found. Core destinations are real links from every
// page, both assessment doors are visible, and the mobile menu leads with
// core destinations instead of 11 AI pages. The discovery call link still
// only renders after an assessment or form completion.
const CORE_LINKS = [
  { to: "/services", label: "Services", testid: "nav-services" },
  { to: "/industries", label: "Industries", testid: "nav-industries" },
  { to: "/service-areas", label: "Service Areas", testid: "nav-service-areas" },
  { to: "/resources", label: "Resources", testid: "nav-resources" },
  { to: "/about", label: "About", testid: "nav-about" },
  { to: "/contact", label: "Contact", testid: "nav-contact" },
];

const TOOL_LINKS = [
  { to: "/business-technology-assessment", label: "Technology Assessment", testid: "nav-bta" },
  { to: "/ai-readiness-assessment", label: "AI Readiness Assessment", testid: "nav-ai-assessment" },
  { to: "/cyber-risk-scorecard", label: "Risk Score", testid: "nav-scorecard" },
  { to: "/human-risk-simulation", label: "Human Risk", testid: "nav-human-risk-simulation" },
  { to: "/ai-roi-preview", label: "ROI Calculator", testid: "nav-roi-calculator" },
];

const AI_LINKS = [
  { to: "/ai-governance", label: "AI Governance" },
  { to: "/ai-risk-assessment", label: "AI Risk Assessment" },
  { to: "/ai-security-assessment", label: "AI Security Assessment" },
  { to: "/microsoft-copilot-readiness", label: "Microsoft Copilot Readiness" },
  { to: "/ai-policy-development", label: "AI Policy Development" },
  { to: "/ai-data-governance", label: "AI Data Governance" },
  { to: "/shadow-ai-risk-assessment", label: "Shadow AI Risk Assessment" },
  { to: "/ai-automation-consulting", label: "AI Automation Consulting" },
  { to: "/ai-adoption-strategy", label: "AI Adoption Strategy" },
  { to: "/responsible-ai-consulting", label: "Responsible AI Consulting" },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const completed = useAssessmentCompleted();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const sectionLink = "text-[13px] font-semibold text-[#33475e] hover:text-[#0077B3] transition-colors whitespace-nowrap";
  const toolLink = "text-[13px] font-semibold text-[#0077B3] hover:text-[#005f8f] transition-colors whitespace-nowrap";
  const mobileLink = "block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold";

  return (
    <>
      <header
        data-testid="navigation"
        role="navigation"
        aria-label="Main navigation"
        className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-md border-b border-[#dbe7f2] shadow-[0_1px_8px_rgba(10,18,32,0.06)]"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <Link
            to="/"
            data-testid="nav-logo"
            className="flex items-center gap-3 shrink-0"
            aria-label="Veracity Technologies home"
            onClick={() => setMobileOpen(false)}
          >
            <img src="/images/logo-circle-300.webp" alt="Veracity Technologies" className="w-11 h-11 object-contain" width={44} height={44} />
            <span className="font-extrabold text-xl tracking-tight text-[#0a1220]" style={{ fontFamily: "Outfit, sans-serif" }}>
              VERACITY<span className="text-[#0077B3]"> TECHNOLOGIES</span>
            </span>
          </Link>

          <div className="flex items-center gap-5 shrink-0">
            <a data-testid="nav-phone" href="tel:9529417333" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#33475e] hover:text-[#0077B3] transition-colors">
              <Phone className="w-4 h-4" />
              (952) 941-7333
            </a>
            <Button
              data-testid="nav-cta"
              onClick={() => navigate("/business-technology-assessment")}
              className="bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-sm font-bold text-sm px-5"
            >
              Start an Assessment
            </Button>
            <button
              data-testid="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-[#0a1220] transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="hidden lg:block border-t border-[#e8f0f8]">
          <div className="max-w-7xl mx-auto px-6 h-11 flex items-center gap-5 overflow-x-auto">
            {CORE_LINKS.map((l) => (
              <Link key={l.to} to={l.to} data-testid={l.testid} className={sectionLink}>{l.label}</Link>
            ))}
            <span className="h-5 w-px bg-[#dbe7f2] shrink-0" aria-hidden="true" />
            <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0077B3] whitespace-nowrap">
              <ClipboardCheck className="w-3.5 h-3.5" /> Free Tools
            </span>
            {TOOL_LINKS.map((l) => (
              <Link key={l.to} to={l.to} data-testid={l.testid} className={toolLink}>{l.label}</Link>
            ))}
          </div>
        </div>

        {mobileOpen && (
          <div data-testid="mobile-menu" className="lg:hidden bg-white border-t border-[#e8f0f8] px-6 py-6 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {CORE_LINKS.map((l) => (
              <Link key={l.to} to={l.to} data-testid={`mobile-${l.testid}`} className={mobileLink} onClick={() => setMobileOpen(false)}>{l.label}</Link>
            ))}
            <Link to="/careers" data-testid="mobile-nav-careers" className={mobileLink} onClick={() => setMobileOpen(false)}>Careers</Link>
            {completed && (
              <Link to="/discovery-call" data-testid="mobile-nav-discovery-call" className={mobileLink} onClick={() => setMobileOpen(false)}>Book a Discovery Call</Link>
            )}
            <p className="text-[#0a1220] font-bold text-sm pt-2">Free Tools</p>
            <div className="space-y-2 pl-3">
              {TOOL_LINKS.map((l) => (
                <Link key={l.to} to={l.to} data-testid={`mobile-${l.testid}`} className="block text-[#0077B3] hover:text-[#005f8f] text-sm font-semibold" onClick={() => setMobileOpen(false)}>{l.label}</Link>
              ))}
            </div>
            <details>
              <summary className="text-[#0a1220] font-bold text-sm pt-2 cursor-pointer">AI Services</summary>
              <div className="space-y-2 pl-3 pt-2">
                {AI_LINKS.map((l) => (
                  <Link key={l.to} to={l.to} className="block text-[#33475e] hover:text-[#0077B3] text-sm" onClick={() => setMobileOpen(false)}>{l.label}</Link>
                ))}
              </div>
            </details>
            <a href="tel:9529417333" className="flex items-center gap-2 text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">
              <Phone className="w-4 h-4" /> (952) 941-7333
            </a>
            <Button
              data-testid="mobile-nav-cta"
              onClick={() => { setMobileOpen(false); navigate("/business-technology-assessment"); }}
              className="w-full bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-sm font-bold"
            >
              Start an Assessment
            </Button>
          </div>
        )}
      </header>
      {/* Spacer so the fixed header never overlaps inner-page heroes. The
          homepage hero already carries top padding for the fixed header. */}
      {!isHome && <div aria-hidden="true" className="h-16 lg:h-[108px]" />}
    </>
  );
}
