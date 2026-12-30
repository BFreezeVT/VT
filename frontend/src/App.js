import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./sections/Navigation";
import HeroSection from "./sections/HeroSection";
import TrustIndicators from "./sections/TrustIndicators";
import { Component, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import DiscoveryCall from "./pages/DiscoveryCall";
import { useLocation } from "react-router-dom";
import { trackHubSpotPageView } from "./lib/hubspot";

// Route-level code splitting - each non-homepage page (and its dependencies like recharts/jspdf)
// ships in its own chunk instead of bloating the initial homepage bundle every visitor downloads.
const ServiceAreasIndex = lazy(() => import("./pages/ServiceAreasIndex"));
const ServiceAreaPage = lazy(() => import("./pages/ServiceAreaPage"));
const IndustryPage = lazy(() => import("./pages/IndustryPage"));
const BusinessTechAssessment = lazy(() => import("./pages/BusinessTechAssessment"));
const AIPage = lazy(() => import("./pages/AIPage"));
const BlogIndex = lazy(() => import("./pages/BlogIndex"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const CyberRiskScorecard = lazy(() => import("./pages/CyberRiskScorecard"));
const AIROIPreview = lazy(() => import("./pages/AIROIPreview"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const HumanRiskSimulation = lazy(() => import("./pages/HumanRiskSimulation"));
const ClientSuccess = lazy(() => import("./pages/ClientSuccess"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Careers = lazy(() => import("./pages/Careers"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const TwoFreeHours = lazy(() => import("./pages/TwoFreeHours"));
const Aspirin = lazy(() => import("./pages/Aspirin"));
const FreeNetworkAssessment = lazy(() => import("./pages/FreeNetworkAssessment"));
const InitialConsultation = lazy(() => import("./pages/InitialConsultation"));
const ITBuyersGuide = lazy(() => import("./pages/ITBuyersGuide"));
const CyberSecurityTipOfTheWeek = lazy(() => import("./pages/CyberSecurityTipOfTheWeek"));
const MasteringAI = lazy(() => import("./pages/MasteringAI"));
const MaximizingAI = lazy(() => import("./pages/MaximizingAI"));
const CybersecurityThatWorks = lazy(() => import("./pages/CybersecurityThatWorks"));
const AiriaRequest = lazy(() => import("./pages/AiriaRequest"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const SOC2Compliance = lazy(() => import("./pages/SOC2Compliance"));
const PressReleases = lazy(() => import("./pages/PressReleases"));
const SupportCenter = lazy(() => import("./pages/SupportCenter"));
const ReferralProgram = lazy(() => import("./pages/ReferralProgram"));
const ServicesHub = lazy(() => import("./pages/ServicesHub"));
const IndustriesHub = lazy(() => import("./pages/IndustriesHub"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AnswerPage = lazy(() => import("./pages/AnswerPage"));

// Below-fold homepage sections - each ships in its own chunk instead of bloating the
// initial bundle every visitor downloads. Navigation, HeroSection and TrustIndicators
// above stay eager so the first viewport renders from the main chunk. Each section
// gets its own Suspense boundary (fallback null) so sections reveal independently as
// their chunk arrives instead of one slow chunk holding up the whole page.
const CoreServices = lazy(() => import("./sections/CoreServices"));
const AIService = lazy(() => import("./sections/AIService"));
const Industries = lazy(() => import("./sections/Industries"));
const BusinessReality = lazy(() => import("./sections/BusinessReality"));
const FreeTools = lazy(() => import("./sections/FreeTools"));
const HowItWorks = lazy(() => import("./sections/HowItWorks"));
const CaseStudy = lazy(() => import("./sections/CaseStudy"));
const RiskReversal = lazy(() => import("./sections/RiskReversal"));
const FAQSection = lazy(() => import("./sections/FAQSection"));
const Footer = lazy(() => import("./sections/Footer"));
const EbookPopup = lazy(() => import("./sections/EbookPopup"));

// Color stops for the progressive gradient. Kept light on purpose: the page
// starts near-white and only deepens to a medium navy at the bottom, never
// near-black, so the homepage reads light. Sections that need a dark
// background for white text carry their own explicit dark background.
const gradientStops = [
  [242, 247, 252],  // 0% - #f2f7fc lightest
  [232, 240, 248],  // 10%
  [220, 232, 243],  // 20%
  [205, 221, 237],  // 30%
  [186, 206, 228],  // 40%
  [164, 190, 218],  // 50%
  [138, 170, 205],  // 60%
  [110, 146, 190],  // 70%
  [82, 122, 172],   // 80%
  [56, 94, 148],    // 90%
  [28, 47, 74],     // 100% - #1c2f4a medium navy, never near-black
];

function lerpColor(stops, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const idx = clamped * (stops.length - 1);
  const lower = Math.floor(idx);
  const upper = Math.min(lower + 1, stops.length - 1);
  const frac = idx - lower;
  return `rgb(${Math.round(stops[lower][0] + (stops[upper][0] - stops[lower][0]) * frac)},${Math.round(stops[lower][1] + (stops[upper][1] - stops[lower][1]) * frac)},${Math.round(stops[lower][2] + (stops[upper][2] - stops[lower][2]) * frac)})`;
}

function HubSpotPageView() {
  const { pathname } = useLocation();
  const firstRender = useRef(true);
  useEffect(() => {
    // The tracking script records the initial page view itself. Report
    // client-side route changes so SPA navigation keeps attribution intact.
    if (firstRender.current) { firstRender.current = false; return; }
    trackHubSpotPageView(pathname);
  }, [pathname]);
  return null;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const id = hash.replace("#", "");
    // Route chunks are lazy, so the target may not exist on the first frame.
    // Retry briefly instead of giving up and dumping the visitor at the top.
    // Assessment deep links (#start) jump instantly: the click already said
    // "start", a long smooth scroll halfway down the page is the friction
    // this removes.
    let attempts = 0;
    let timer;
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: id === "start" ? "auto" : "smooth" });
      } else if (attempts < 40) {
        attempts += 1;
        timer = setTimeout(tryScroll, 50);
      } else {
        window.scrollTo(0, 0);
      }
    };
    const frame = requestAnimationFrame(tryScroll);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [pathname, hash]);
  return null;
}

function useScrollGradient(ref) {
  const handleScroll = useCallback(() => {
    if (!ref.current) return;
    const scrollHeight = document.body.scrollHeight - window.innerHeight;
    const rawT = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
    // Keep the first 60% linear (unchanged) so white-text sections that already rely on it
    // (Industries, BusinessReality, WhySpecializedIT, Compliance, HowItWorks) keep their
    // existing contrast. Ease the final 40% so it darkens more gradually instead of
    // plateauing near-black too early, deepening the "descent" feel toward the bottom.
    const t = rawT <= 0.6 ? rawT : 0.6 + Math.pow((rawT - 0.6) / 0.4, 1.4) * 0.4;
    ref.current.style.backgroundColor = lerpColor(gradientStops, t);
  }, [ref]);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);
}

function HomePage() {
  const pageRef = useRef(null);
  useScrollGradient(pageRef);

  return (
    <div ref={pageRef} className="min-h-screen page-gradient" data-testid="app-root">
      <Navigation />
      <main role="main">
        <HeroSection />
        <TrustIndicators />
        <LazySection><BusinessReality /></LazySection>
        <LazySection><FreeTools /></LazySection>
        <LazySection><CoreServices /></LazySection>
        <LazySection><AIService /></LazySection>
        <LazySection><Industries /></LazySection>
        <LazySection><CaseStudy /></LazySection>
        <LazySection><HowItWorks /></LazySection>
        <LazySection><RiskReversal /></LazySection>
        <LazySection><FAQSection /></LazySection>
      </main>
      <LazySection><Footer /></LazySection>
      <LazySection><EbookPopup /></LazySection>
    </div>
  );
}

// Per-section Suspense boundary for a lazy homepage section. Fallback is null (no
// skeleton) because these sections sit below the fold; each reveals as its own chunk
// arrives instead of blocking on the slowest chunk.
function LazySection({ children }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

function RouteFallback() {
  return (
    <div className="min-h-screen bg-[#1c2f4a] flex items-center justify-center px-6" data-testid="route-loading-fallback">
      <p className="text-white text-base font-semibold">Loading, one moment...</p>
    </div>
  );
}

// If a lazy route chunk fails to load (for example a stale bundle after a
// new deployment), show a recoverable message instead of a blank page.
class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="min-h-screen bg-[#1c2f4a] flex items-center justify-center px-6" data-testid="route-error-fallback">
          <div className="text-center">
            <p className="text-white text-lg font-bold mb-3">This page did not load.</p>
            <p className="text-[#94a8be] text-sm mb-6">A refresh usually fixes it. Prefer to talk now? Call (952) 941-7333.</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-sm font-bold text-sm px-6 h-11"
            >
              Refresh the Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <BrowserRouter>
        <ScrollToTop />
        <HubSpotPageView />
        <RouteErrorBoundary>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/service-areas" element={<ServiceAreasIndex />} />
          <Route path="/service-areas/:citySlug" element={<ServiceAreaPage />} />
          <Route path="/industries/:industrySlug" element={<IndustryPage />} />
          <Route path="/business-technology-assessment" element={<BusinessTechAssessment />} />
          <Route path="/resources" element={<BlogIndex />} />
          <Route path="/resources/:slug" element={<BlogPost />} />
          <Route path="/cyber-risk-scorecard" element={<CyberRiskScorecard />} />
          <Route path="/ai-roi-preview" element={<AIROIPreview />} />
          <Route path="/services/:serviceSlug" element={<ServicePage />} />
          <Route path="/human-risk-simulation" element={<HumanRiskSimulation />} />
          <Route path="/client-success" element={<ClientSuccess />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/2-free-hours" element={<TwoFreeHours />} />
          <Route path="/aspirin" element={<Aspirin />} />
          <Route path="/free-network-assessment" element={<FreeNetworkAssessment />} />
          <Route path="/initial-consultation" element={<InitialConsultation />} />
          <Route path="/it-buyers-guide" element={<ITBuyersGuide />} />
          <Route path="/cyber-security-tip-of-the-week" element={<CyberSecurityTipOfTheWeek />} />
          <Route path="/mastering-ai" element={<MasteringAI />} />
          <Route path="/maximizing-ai" element={<MaximizingAI />} />
          <Route path="/cybersecurity-that-works" element={<CybersecurityThatWorks />} />
          <Route path="/airia-request" element={<AiriaRequest />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/discovery-call" element={<DiscoveryCall />} />
          <Route path="/soc-2-compliance" element={<SOC2Compliance />} />
          <Route path="/press-releases" element={<PressReleases />} />
          <Route path="/support-center" element={<SupportCenter />} />
          <Route path="/referral-program" element={<ReferralProgram />} />
          <Route path="/services" element={<ServicesHub />} />
          <Route path="/industries" element={<IndustriesHub />} />
          <Route path="/answers/:answerSlug" element={<AnswerPage />} />
          <Route path="/:aiSlug" element={<AIPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
        </RouteErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
