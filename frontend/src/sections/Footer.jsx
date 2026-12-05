import { Phone, Mail, MapPin, Linkedin, Youtube, Facebook } from "lucide-react";
import { Separator } from "../components/ui/separator";
import { Link } from "react-router-dom";
import { useAssessmentCompleted } from "../lib/assessmentCompletion";

export default function Footer() {
  // The "Book a Discovery Call" link only renders after the visitor has
  // completed an assessment or submitted a form.
  const completed = useAssessmentCompleted();
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      data-testid="footer"
      role="contentinfo"
      aria-label="Veracity Technologies contact information, credentials, and affiliations"
      className="bg-[#16283f] border-t border-white/5 pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="max-w-[300px] overflow-hidden mb-1 relative" style={{ marginBottom: "-8px" }}>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ filter: "blur(15px)" }}>
                <img
                  src="/images/logo-full-384.webp"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  width={384}
                  height={384}
                  className="w-full h-auto object-contain scale-110 opacity-60"
                  style={{ marginTop: "-10%", marginBottom: "-15%" }}
                />
              </div>
              <img
                src="/images/logo-full-384.webp"
                alt="Veracity Technologies - Rely On Us"
                loading="lazy"
                width={384}
                height={384}
                className="w-full h-auto object-contain scale-110 relative z-10"
                style={{ marginTop: "-10%", marginBottom: "-15%", filter: "drop-shadow(0 0 4px rgba(100,200,220,0.7)) drop-shadow(0 0 12px rgba(100,200,220,0.4)) drop-shadow(0 0 25px rgba(100,200,220,0.2))" }}
                data-testid="footer-logo"
              />
            </div>
            <div className="flex items-center justify-center gap-4 mt-3 max-w-[300px]">
              <a
                data-testid="footer-linkedin"
                href="https://www.linkedin.com/company/veracity-technologies/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veracity Technologies on LinkedIn"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-[#0077B3] text-white hover:bg-[#003B71] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                data-testid="footer-youtube"
                href="https://www.youtube.com/@VeracityTechnologies"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veracity Technologies on YouTube"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-[#FF0000] text-white hover:bg-[#cc0000] transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                data-testid="footer-facebook"
                href="https://www.facebook.com/veracitytech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veracity Technologies on Facebook"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-[#1877F2] text-white hover:bg-[#0d65d9] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="overline text-[#94a8be] mb-4">Services</p>
            <div className="space-y-2">
              <Link data-testid="footer-link-service-managed-it" to="/services/managed-it-services" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Managed IT Services</Link>
              <Link data-testid="footer-link-service-cybersecurity" to="/services/cybersecurity-services" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Cybersecurity Services</Link>
              <Link data-testid="footer-link-service-disaster-recovery" to="/services/disaster-recovery-business-continuity" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Disaster Recovery</Link>
              <Link data-testid="footer-link-service-vcio" to="/services/it-consulting-vcio" className="block text-[#94a8be] hover:text-white text-sm transition-colors">IT Consulting & vCIO</Link>
              <Link data-testid="footer-link-service-compliance" to="/services/compliance-services" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Compliance Services</Link>
              <Link data-testid="footer-link-human-risk-simulation" to="/human-risk-simulation" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Human Risk Simulation</Link>
              <Link data-testid="footer-link-client-success" to="/client-success" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Client Success Stories</Link>
            </div>
          </div>

          {/* AI Services */}
          <div>
            <p className="overline text-[#94a8be] mb-4">AI Services</p>
            <div className="space-y-2">
              <Link data-testid="footer-link-ai-readiness-assessment" to="/ai-readiness-assessment" className="block text-[#94a8be] hover:text-white text-sm transition-colors">AI Readiness Assessment</Link>
              <Link data-testid="footer-link-ai-governance" to="/ai-governance" className="block text-[#94a8be] hover:text-white text-sm transition-colors">AI Governance</Link>
              <Link data-testid="footer-link-ai-risk-assessment" to="/ai-risk-assessment" className="block text-[#94a8be] hover:text-white text-sm transition-colors">AI Risk Assessment</Link>
              <Link data-testid="footer-link-ai-security-assessment" to="/ai-security-assessment" className="block text-[#94a8be] hover:text-white text-sm transition-colors">AI Security Assessment</Link>
              <Link data-testid="footer-link-microsoft-copilot-readiness" to="/microsoft-copilot-readiness" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Microsoft Copilot Readiness</Link>
              <Link data-testid="footer-link-ai-policy-development" to="/ai-policy-development" className="block text-[#94a8be] hover:text-white text-sm transition-colors">AI Policy Development</Link>
              <Link data-testid="footer-link-ai-data-governance" to="/ai-data-governance" className="block text-[#94a8be] hover:text-white text-sm transition-colors">AI Data Governance</Link>
              <Link data-testid="footer-link-shadow-ai-risk-assessment" to="/shadow-ai-risk-assessment" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Shadow AI Risk Assessment</Link>
              <Link data-testid="footer-link-ai-automation-consulting" to="/ai-automation-consulting" className="block text-[#94a8be] hover:text-white text-sm transition-colors">AI Automation Consulting</Link>
              <Link data-testid="footer-link-ai-adoption-strategy" to="/ai-adoption-strategy" className="block text-[#94a8be] hover:text-white text-sm transition-colors">AI Adoption Strategy</Link>
              <Link data-testid="footer-link-responsible-ai-consulting" to="/responsible-ai-consulting" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Responsible AI Consulting</Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="overline text-[#94a8be] mb-4">Navigate</p>
            <div className="space-y-2">
              <button data-testid="footer-link-why" onClick={() => scrollTo("why-it")} className="block text-[#94a8be] hover:text-white text-sm transition-colors">Why Specialized IT</button>
              <button data-testid="footer-link-approach" onClick={() => scrollTo("approach")} className="block text-[#94a8be] hover:text-white text-sm transition-colors">Our Approach</button>
              <button data-testid="footer-link-industries" onClick={() => scrollTo("industries")} className="block text-[#94a8be] hover:text-white text-sm transition-colors">Industries</button>
              <button data-testid="footer-link-ai" onClick={() => scrollTo("ai-service")} className="block text-[#94a8be] hover:text-white text-sm transition-colors">AI as a Service</button>
              <button data-testid="footer-link-compliance" onClick={() => scrollTo("compliance")} className="block text-[#94a8be] hover:text-white text-sm transition-colors">Compliance</button>
              <button data-testid="footer-link-faq" onClick={() => scrollTo("faq")} className="block text-[#94a8be] hover:text-white text-sm transition-colors">FAQ</button>
              <button data-testid="footer-link-audit" onClick={() => scrollTo("audit")} className="block text-[#0077B3] hover:text-white text-sm transition-colors font-medium">Free Audit</button>
              <Link data-testid="footer-link-bta" to="/business-technology-assessment" className="block text-[#0077B3] hover:text-white text-sm transition-colors font-medium">Business Technology Assessment</Link>
              <Link data-testid="footer-link-free-network-assessment" to="/free-network-assessment" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Free Network Assessment</Link>
              <Link data-testid="footer-link-2-free-hours" to="/2-free-hours" className="block text-[#94a8be] hover:text-white text-sm transition-colors">2 Free Hours of Support</Link>
              <Link data-testid="footer-link-it-buyers-guide" to="/it-buyers-guide" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Free IT Buyers Guide</Link>
              <Link data-testid="footer-link-mastering-ai" to="/mastering-ai" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Mastering AI (Free Book)</Link>
              <Link data-testid="footer-link-maximizing-ai" to="/maximizing-ai" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Maximizing AI (Free Book)</Link>
              <Link data-testid="footer-link-roi-calculator" to="/ai-roi-preview" className="block text-[#94a8be] hover:text-white text-sm transition-colors">AI ROI Calculator</Link>
              <Link data-testid="footer-link-areas" to="/service-areas" className="block text-[#94a8be] hover:text-white text-sm transition-colors mt-1">Service Areas</Link>
              <Link data-testid="footer-link-resources" to="/resources" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Resources</Link>
              <Link data-testid="footer-link-about" to="/about" className="block text-[#94a8be] hover:text-white text-sm transition-colors">About Us</Link>
              <Link data-testid="footer-link-testimonials" to="/testimonials" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Testimonials</Link>
              <Link data-testid="footer-link-careers" to="/careers" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Careers</Link>
              <Link data-testid="footer-link-contact" to="/contact" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Contact Us</Link>
              {completed && (
                <Link data-testid="footer-link-discovery-call" to="/discovery-call" className="block text-[#94a8be] hover:text-white text-sm transition-colors">Book a Discovery Call</Link>
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="overline text-[#94a8be] mb-4">Contact</p>
            <div className="space-y-3">
              <a
                data-testid="footer-phone"
                href="tel:9529417333"
                className="flex items-center gap-2 text-[#94a8be] hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0077B3]" />
                (952) 941-7333
              </a>
              <a
                data-testid="footer-email"
                href="mailto:info@veracitytechmn.com"
                className="flex items-center gap-2 text-[#94a8be] hover:text-white text-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0077B3]" />
                info@veracitytechmn.com
              </a>
              <a
                data-testid="footer-google-business"
                href="https://www.google.com/maps/place/Veracity+Technologies"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-[#94a8be] hover:text-white text-sm transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#0077B3] mt-0.5 flex-shrink-0" />
                <span>Minneapolis-St. Paul, MN</span>
              </a>
            </div>
          </div>

          {/* Affiliations */}
          <div>
            <p className="overline text-[#94a8be] mb-4">Credentials</p>
            <div className="space-y-2 text-sm text-[#94a8be]">
              <p data-testid="footer-credential-0">CMMC Registered Provider</p>
              <p data-testid="footer-credential-1">ISO 27001 Aligned</p>
              <p data-testid="footer-credential-2">CompTIA Security+ Certified</p>
            </div>
            <Separator className="my-4 bg-[#1e6bb8]" />
            <p className="overline text-[#94a8be] mb-2">Affiliations</p>
            <div className="space-y-1 text-sm text-[#94a8be]">
              <p data-testid="footer-affiliation-agc">AGC of America</p>
              <p data-testid="footer-affiliation-abc">ABC (Associated Builders and Contractors)</p>
            </div>
          </div>
        </div>

        <Separator className="bg-[#1e6bb8] mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p data-testid="footer-copyright" className="text-[#94a8be]/60 text-xs">
            &copy; {new Date().getFullYear()} Veracity Technologies. All rights reserved. &middot; Last updated December 2025
          </p>
          <div className="flex items-center gap-4 text-xs text-[#94a8be]/60">
            <Link data-testid="footer-privacy" to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <button data-testid="footer-terms" className="hover:text-white transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
