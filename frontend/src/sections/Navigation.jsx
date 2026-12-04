import { useState } from "react";
import { Phone, Menu, X, ClipboardCheck } from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { useAssessmentCompleted } from "../lib/assessmentCompletion";

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  // The mobile "Book a Discovery Call" link only renders after the visitor
  // has completed an assessment or submitted a form.
  const completed = useAssessmentCompleted();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const sectionLink = "text-[13px] font-semibold text-[#33475e] hover:text-[#0077B3] transition-colors whitespace-nowrap";
  const toolLink = "text-[13px] font-semibold text-[#0077B3] hover:text-[#005f8f] transition-colors whitespace-nowrap";

  return (
    <header
      data-testid="navigation"
      role="navigation"
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-md border-b border-[#dbe7f2] shadow-[0_1px_8px_rgba(10,18,32,0.06)]"
    >
      {/* Row 1: logo with clear space, phone and CTA on the right */}
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <button
          data-testid="nav-logo"
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-3 shrink-0"
          aria-label="Veracity Technologies, back to top"
        >
          <img src="/images/logo-circle-300.webp" alt="Veracity Technologies" className="w-11 h-11 object-contain" width={44} height={44} />
          <span className="font-extrabold text-xl tracking-tight text-[#0a1220]" style={{ fontFamily: "Outfit, sans-serif" }}>
            VERACITY<span className="text-[#0077B3]"> TECHNOLOGIES</span>
          </span>
        </button>

        <div className="flex items-center gap-5 shrink-0">
          <a data-testid="nav-phone" href="tel:9529417333" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#33475e] hover:text-[#0077B3] transition-colors">
            <Phone className="w-4 h-4" />
            (952) 941-7333
          </a>
          <Button
            data-testid="nav-cta"
            onClick={() => scrollTo("audit")}
            className="bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-sm font-bold text-sm px-5"
          >
            Get Free Assessment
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

      {/* Row 2: clean aligned nav tabs, tools grouped and distinct */}
      <div className="hidden lg:block border-t border-[#e8f0f8]">
        <div className="max-w-7xl mx-auto px-6 h-11 flex items-center gap-5">
          <button data-testid="nav-ai" onClick={() => scrollTo("core-services")} className={sectionLink}>Services</button>
          <button data-testid="nav-approach" onClick={() => scrollTo("approach")} className={sectionLink}>Approach</button>
          <button data-testid="nav-industries" onClick={() => scrollTo("industries")} className={sectionLink}>Industries</button>
          <button data-testid="nav-compliance" onClick={() => scrollTo("compliance")} className={sectionLink}>Compliance</button>
          <button data-testid="nav-faq" onClick={() => scrollTo("faq")} className={sectionLink}>FAQ</button>
          <Link to="/about" data-testid="nav-about" className={sectionLink}>About</Link>
          <Link to="/careers" data-testid="nav-careers" className={sectionLink}>Careers</Link>
          <Link to="/contact" data-testid="nav-contact" className={sectionLink}>Contact</Link>
          <span className="h-5 w-px bg-[#dbe7f2] shrink-0" aria-hidden="true" />
          <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0077B3] whitespace-nowrap">
            <ClipboardCheck className="w-3.5 h-3.5" /> Free Tools
          </span>
          <Link to="/business-technology-assessment" data-testid="nav-bta" className={toolLink}>Assessment</Link>
          <Link to="/cyber-risk-scorecard" data-testid="nav-scorecard" className={toolLink}>Risk Score</Link>
          <Link to="/human-risk-simulation" data-testid="nav-human-risk-simulation" className={toolLink}>Human Risk</Link>
          <Link to="/ai-roi-preview" data-testid="nav-roi-calculator" className={toolLink}>ROI Calculator</Link>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div data-testid="mobile-menu" className="lg:hidden bg-white border-t border-[#e8f0f8] px-6 py-6 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <button data-testid="mobile-nav-why" onClick={() => scrollTo("why-it")} className="block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">Why Us</button>
          <button data-testid="mobile-nav-approach" onClick={() => scrollTo("approach")} className="block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">Approach</button>
          <button data-testid="mobile-nav-industries" onClick={() => scrollTo("industries")} className="block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">Industries</button>
          <button data-testid="mobile-nav-ai" onClick={() => scrollTo("ai-service")} className="block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">Services</button>
          <p className="text-[#0a1220] font-bold text-sm pt-2">AI Services</p>
          <div className="space-y-2 pl-3">
            <Link to="/ai-readiness-assessment" data-testid="mobile-nav-ai-readiness-assessment" className="block text-[#33475e] hover:text-[#0077B3] text-sm">AI Readiness Assessment</Link>
            <Link to="/ai-governance" data-testid="mobile-nav-ai-governance" className="block text-[#33475e] hover:text-[#0077B3] text-sm">AI Governance</Link>
            <Link to="/ai-risk-assessment" data-testid="mobile-nav-ai-risk-assessment" className="block text-[#33475e] hover:text-[#0077B3] text-sm">AI Risk Assessment</Link>
            <Link to="/ai-security-assessment" data-testid="mobile-nav-ai-security-assessment" className="block text-[#33475e] hover:text-[#0077B3] text-sm">AI Security Assessment</Link>
            <Link to="/microsoft-copilot-readiness" data-testid="mobile-nav-microsoft-copilot-readiness" className="block text-[#33475e] hover:text-[#0077B3] text-sm">Microsoft Copilot Readiness</Link>
            <Link to="/ai-policy-development" data-testid="mobile-nav-ai-policy-development" className="block text-[#33475e] hover:text-[#0077B3] text-sm">AI Policy Development</Link>
            <Link to="/ai-data-governance" data-testid="mobile-nav-ai-data-governance" className="block text-[#33475e] hover:text-[#0077B3] text-sm">AI Data Governance</Link>
            <Link to="/shadow-ai-risk-assessment" data-testid="mobile-nav-shadow-ai-risk-assessment" className="block text-[#33475e] hover:text-[#0077B3] text-sm">Shadow AI Risk Assessment</Link>
            <Link to="/ai-automation-consulting" data-testid="mobile-nav-ai-automation-consulting" className="block text-[#33475e] hover:text-[#0077B3] text-sm">AI Automation Consulting</Link>
            <Link to="/ai-adoption-strategy" data-testid="mobile-nav-ai-adoption-strategy" className="block text-[#33475e] hover:text-[#0077B3] text-sm">AI Adoption Strategy</Link>
            <Link to="/responsible-ai-consulting" data-testid="mobile-nav-responsible-ai-consulting" className="block text-[#33475e] hover:text-[#0077B3] text-sm">Responsible AI Consulting</Link>
          </div>
          <button data-testid="mobile-nav-compliance" onClick={() => scrollTo("compliance")} className="block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">Compliance</button>
          <p className="text-[#0a1220] font-bold text-sm pt-2">Free Tools</p>
          <div className="space-y-2 pl-3">
            <Link to="/business-technology-assessment" data-testid="mobile-nav-bta" className="block text-[#0077B3] hover:text-[#005f8f] text-sm font-semibold">Business Technology Assessment</Link>
            <Link to="/cyber-risk-scorecard" data-testid="mobile-nav-scorecard" className="block text-[#0077B3] hover:text-[#005f8f] text-sm font-semibold">Cyber Risk Scorecard</Link>
            <Link to="/human-risk-simulation" data-testid="mobile-nav-human-risk-simulation" className="block text-[#0077B3] hover:text-[#005f8f] text-sm font-semibold">Human Risk Simulation</Link>
            <Link to="/ai-roi-preview" data-testid="mobile-nav-roi-calculator" className="block text-[#0077B3] hover:text-[#005f8f] text-sm font-semibold">AI ROI Calculator</Link>
          </div>
          <Link to="/contact" data-testid="mobile-nav-contact" className="block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">Contact Us</Link>
          {completed && (
            <Link to="/discovery-call" data-testid="mobile-nav-discovery-call" className="block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">Book a Discovery Call</Link>
          )}
          <button data-testid="mobile-nav-faq" onClick={() => scrollTo("faq")} className="block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">FAQ</button>
          <Link to="/about" data-testid="mobile-nav-about" className="block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">About Us</Link>
          <Link to="/careers" data-testid="mobile-nav-careers" className="block text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">Careers</Link>
          <a href="tel:9529417333" className="flex items-center gap-2 text-[#33475e] hover:text-[#0077B3] text-sm font-semibold">
            <Phone className="w-4 h-4" /> (952) 941-7333
          </a>
          <Button
            data-testid="mobile-nav-cta"
            onClick={() => scrollTo("audit")}
            className="w-full bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-sm font-bold"
          >
            Get Free Assessment
          </Button>
        </div>
      )}
    </header>
  );
}
