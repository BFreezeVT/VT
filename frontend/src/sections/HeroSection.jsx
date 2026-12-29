import { ArrowDown, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAssessmentCompleted } from "../lib/assessmentCompletion";

// Self-hosted WebP - operations team reviewing security dashboards, Minneapolis skyline
const HERO_BG = "/images/homepage-hero-operations.webp";

const rotatingWords = ["AI-Driven", "Automated", "Intelligent", "Optimized"];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [fade, setFade] = useState(true);
  // The "Schedule a Strategy Discussion" call button only renders after the
  // visitor has completed an assessment or submitted a form.
  const completed = useAssessmentCompleted();

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % rotatingWords.length);
        setFade(true);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      data-testid="hero-section"
      aria-label="Veracity Technologies - AI-Driven Managed Intelligence"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
      itemScope
      itemType="https://schema.org/WPHeader"
    >
      {/* Background: operations team photo under a left-to-right light wash so the
          headline stays readable while the team and skyline show through */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-[#eef4fa]/85 to-white/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/70" />

      {/* Animated grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #0077B3 1px, transparent 0)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 w-full">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8 animate-fade-in-up stagger-1">
            <div className="w-2 h-2 rounded-full bg-[#0077B3] animate-pulse" />
            <p className="text-base sm:text-lg font-bold uppercase tracking-[0.15em] text-[#0077B3]">
              The Modern MSP for Organizations Ready to Move Beyond Reactive IT
            </p>
          </div>

          <h1
            data-testid="hero-headline"
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-[#0a1220] mb-8 animate-fade-in-up stagger-2"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Managed IT &amp; Cybersecurity
            <br />
            <span className="text-[#0077B3]">Built for the AI + Automation World.</span>
          </h1>

          <p
            data-testid="hero-subhead"
            className="text-base md:text-lg text-[#33475e] leading-relaxed mb-10 max-w-2xl animate-fade-in-up stagger-3"
          >
            Helping organizations of 10 to 300 users reduce risk, strengthen cybersecurity, and leverage AI responsibly, with deep expertise in financial services, commercial construction, manufacturing, and high-compliance industries.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-in-up stagger-4">
            <Link
              data-testid="hero-cta-button"
              to="/business-technology-assessment#start"
              className="bg-[#0077B3] text-white hover:bg-[#005f8f] rounded-sm font-bold text-base px-8 h-12 animate-pulse-glow inline-flex items-center justify-center"
            >
              Business Technology Assessment
            </Link>
            <Link
              data-testid="hero-cta-ai-assessment"
              to="/ai-readiness-assessment#start"
              className="bg-white text-[#0077B3] border-2 border-[#0077B3] hover:bg-[#eef4fa] rounded-sm font-bold text-base px-8 h-12 inline-flex items-center justify-center"
            >
              AI Readiness Assessment
            </Link>
            {completed && (
              <a
                data-testid="hero-secondary-cta"
                href="tel:9529417333"
                className="flex items-center gap-2 border border-[#0a1220]/25 hover:border-[#0077B3] rounded-sm px-6 h-12 text-[#0a1220] hover:text-[#0077B3] bg-white/70 text-sm font-semibold transition-all"
              >
                Schedule a Strategy Discussion
              </a>
            )}
          </div>

          {/* Trust badges */}
          <div className="mt-14 flex flex-wrap items-center gap-4 animate-fade-in-up stagger-5">
            {[
              { label: "Cybersecurity" },
              { label: "SOC 2" },
              { label: "AI + Automation" },
            ].map((badge) => (
              <span key={badge.label} className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[#33475e] border border-[#dbe7f2] bg-white shadow-sm px-3 py-2 rounded">
                <ShieldCheck className="w-3 h-3 text-[#0077B3]" />
                {badge.label}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <button
            data-testid="scroll-indicator"
            onClick={() => scrollTo("business-reality")}
            className="text-[#33475e] hover:text-[#0077B3] transition-colors"
            aria-label="Scroll down"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
