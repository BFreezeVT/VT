import { Heart, ShieldCheck } from "lucide-react";

const GUARANTEE_IMG = "/images/guarantee-confident-owner.webp";

export default function RiskReversal() {
  return (
    <section
      id="risk-reversal"
      data-testid="risk-reversal-section"
      aria-label="Satisfaction guarantee - $100 charity donation if audit doesn’t find 3 actionable improvements"
      className="py-14 lg:py-12 bg-[#16283f]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Image - confident owner, matching the guarantee */}
          <div className="animate-fade-in-up">
            <div className="relative overflow-hidden border border-[#0077B3]/30">
              <img
                data-testid="risk-image"
                src={GUARANTEE_IMG}
                alt="Confident business owner shaking hands with a Veracity consultant"
                className="w-full h-auto object-cover"
                loading="lazy"
                width={960}
                height={640}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#112240] via-[#112240]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-4 h-4 text-[#5cc0e8]" />
                  <p className="text-[#5cc0e8] text-xs uppercase tracking-wider font-semibold">Confidence, backed in writing</p>
                </div>
                <p className="text-white text-sm">Three actionable improvements, or we donate $100 to your favorite industry charity.</p>
              </div>
            </div>
          </div>

          {/* Guarantee card */}
          <div className="animate-fade-in-up stagger-1">
            <div className="grid-border-card p-10 relative">
              <img
                src="/images/logo-circle-300.webp"
                alt="Veracity Technologies"
                loading="lazy"
                width={56}
                height={56}
                className="w-14 h-14 object-contain absolute top-6 right-6 opacity-50 brightness-150 drop-shadow-[0_0_8px_rgba(0,119,179,0.3)]"
              />
              <div className="w-14 h-14 flex items-center justify-center bg-[#FF5722]/10 border border-[#FF5722]/30 mb-6">
                <Heart className="w-7 h-7 text-[#FF5722]" />
              </div>
              <h2
                data-testid="guarantee-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Our Commitment
              </h2>
              <p
                data-testid="guarantee-text"
                className="text-[#c0cfe0] text-base leading-relaxed"
              >
                If we don’t identify at least <span className="text-white font-semibold">three actionable improvements</span> to 
                your operations, we’ll donate <span className="text-[#0077B3] font-bold">$100</span> to your favorite industry charity. 
                That’s how confident we are in the value we deliver.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
