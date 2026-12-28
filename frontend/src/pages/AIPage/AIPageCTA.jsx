import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Button } from "../../components/ui/button";

export default function AIPageCTA({ page }) {
  return (
    <section data-testid="ai-page-cta" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#0077B3] mx-auto mb-4" />
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1c2f4a] mb-4" style={{ fontFamily: "Outfit" }}>
          See where {page.name} fits in your overall technology maturity
        </h2>
        <p className="text-[#3a5068] text-base mb-8 max-w-xl mx-auto">
          One 10-question AI Readiness Assessment scores AI readiness and AI risk together: shadow AI, vendor AI, data exposure, compliance, and automation, with results on screen immediately.
        </p>
        <Link to="/ai-readiness-assessment#start" data-testid="ai-page-bottom-cta">
          <Button className="bg-[#003B71] hover:bg-[#002a52] text-white rounded-sm font-semibold px-8 h-12">
            Start the AI Readiness Assessment
          </Button>
        </Link>
        <p className="text-[#4a5e78] text-xs mt-3">Or call (952) 941-7333</p>
      </div>
    </section>
  );
}
