import { Link } from "react-router-dom";
import { ClipboardCheck, ShieldCheck, Users, Calculator, ArrowRight } from "lucide-react";

const tools = [
  {
    icon: ClipboardCheck,
    title: "Business Technology Assessment",
    desc: "10 questions on IT, cybersecurity, compliance, and continuity. About 3 minutes, results on screen immediately.",
    link: "/business-technology-assessment#start",
    testid: "tools-bta",
    cta: "Start the Assessment",
  },
  {
    icon: ClipboardCheck,
    title: "AI Readiness Assessment",
    desc: "10 questions on AI readiness and AI risk: data, tools, vendors, policy, and people. About 3 minutes, results on screen immediately.",
    link: "/ai-readiness-assessment#start",
    testid: "tools-ai-assessment",
    cta: "Start the AI Assessment",
  },
  {
    icon: ShieldCheck,
    title: "Cyber Risk Scorecard",
    desc: "Answer 12 quick questions and get your business risk score plus a sample ROI estimate.",
    link: "/cyber-risk-scorecard",
    testid: "tools-scorecard",
    cta: "Get Your Risk Score",
  },
  {
    icon: Users,
    title: "Human Risk Simulation",
    desc: "Test how your team responds to AI-driven phishing and social engineering.",
    link: "/human-risk-simulation",
    testid: "tools-human-risk",
    cta: "Run the Simulation",
  },
  {
    icon: Calculator,
    title: "AI ROI Calculator",
    desc: "See how much time and money managed AI and automation could reclaim for your business.",
    link: "/ai-roi-preview",
    testid: "tools-roi",
    cta: "Calculate Your ROI",
  },
];

export default function FreeTools() {
  return (
    <section
      id="free-tools"
      data-testid="free-tools-section"
      aria-label="Free interactive tools"
      className="py-14 lg:py-20 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0077B3] mb-3">Free Tools</p>
          <h2
            data-testid="free-tools-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0a1220] mb-4"
            style={{ fontFamily: "Outfit" }}
          >
            See Where You Stand Before You Spend a Dollar
          </h2>
          <p className="text-[#4a5e78] text-base max-w-2xl mx-auto leading-relaxed">
            Five free interactive tools. No sales call, no obligation. Start with the one that fits your biggest question.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-5">
          {tools.slice(0, 2).map((tool) => (
            <Link
              key={tool.title}
              to={tool.link}
              data-testid={tool.testid}
              className="group flex flex-col rounded-xl border-2 border-[#0077B3]/40 bg-[#eef4fa] hover:border-[#0077B3] hover:shadow-lg hover:shadow-[#0077B3]/10 hover:-translate-y-1 transition-all duration-300 p-8 text-left"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#0077B3] mb-5">
                <tool.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-[#0a1220] font-bold text-2xl leading-snug mb-2" style={{ fontFamily: "Outfit" }}>
                {tool.title}
              </h3>
              <p className="text-[#4a5e78] text-base leading-relaxed mb-5 flex-1">{tool.desc}</p>
              <span className="inline-flex items-center gap-1.5 text-[#0077B3] text-base font-bold group-hover:gap-2.5 transition-all">
                {tool.cta} <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {tools.slice(2).map((tool) => (
            <Link
              key={tool.title}
              to={tool.link}
              data-testid={tool.testid}
              className="group flex flex-col rounded-xl border border-[#dbe7f2] bg-[#f7fafc] hover:border-[#0077B3] hover:shadow-lg hover:shadow-[#0077B3]/10 hover:-translate-y-1 transition-all duration-300 p-6"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#0077B3]/10 border border-[#0077B3]/20 mb-5 group-hover:bg-[#0077B3] transition-colors">
                <tool.icon className="w-6 h-6 text-[#0077B3] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-[#0a1220] font-bold text-lg leading-snug mb-2" style={{ fontFamily: "Outfit" }}>
                {tool.title}
              </h3>
              <p className="text-[#4a5e78] text-sm leading-relaxed mb-5 flex-1">{tool.desc}</p>
              <span className="inline-flex items-center gap-1.5 text-[#0077B3] text-sm font-semibold group-hover:gap-2.5 transition-all">
                {tool.cta} <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
