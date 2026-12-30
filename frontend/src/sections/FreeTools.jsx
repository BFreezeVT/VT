import { Link } from "react-router-dom";
import { ClipboardCheck, ShieldCheck, Users, Calculator, ArrowRight, BookOpen, Briefcase, Landmark, ClipboardList } from "lucide-react";

const personas = [
  {
    icon: Briefcase,
    role: "Owner",
    problem: "You need to know if your technology is helping the business or quietly holding it back.",
    toolLabel: "Business Technology Assessment",
    toolCta: "Start the Assessment",
    toolLink: "/business-technology-assessment#start",
    testid: "persona-owner",
    articles: [
      {
        title: "6 Questions Smart Companies Ask Their IT Provider Every Quarter",
        link: "/resources/6-questions-smart-companies-ask-their-it-provider-every-quarter",
      },
      {
        title: "Is Your Business Ready for AI? A 10-Point Readiness Checklist for Minneapolis SMBs",
        link: "/resources/is-your-business-ready-for-ai-a-10-point-readiness-checklist-for-minneapolis-smbs",
      },
    ],
  },
  {
    icon: Landmark,
    role: "CFO / Controller",
    problem: "You need clear numbers before you approve more technology or AI spending.",
    toolLabel: "AI ROI Calculator",
    toolCta: "Calculate Your ROI",
    toolLink: "/ai-roi-preview",
    testid: "persona-cfo-controller",
    articles: [
      {
        title: "5 Questions Every Minneapolis CFO Should Ask Before Approving an AI Budget",
        link: "/resources/5-questions-every-minneapolis-cfo-should-ask-before-approving-an-ai-budget",
      },
      {
        title: "The ROI of Managed IT Services for Minneapolis Small Businesses",
        link: "/resources/the-roi-of-managed-it-services-for-minneapolis-small-businesses",
      },
    ],
  },
  {
    icon: ClipboardList,
    role: "Operations / Compliance",
    problem: "You need to know where compliance and day to day risk could catch your team off guard.",
    toolLabel: "Cyber Risk Scorecard",
    toolCta: "Get Your Risk Score",
    toolLink: "/cyber-risk-scorecard",
    testid: "persona-operations-compliance",
    articles: [
      {
        title: "What a Real IT Compliance Audit Looks Like and How Minneapolis Businesses Can Prepare",
        link: "/resources/what-a-real-it-compliance-audit-looks-like-and-how-minneapolis-businesses-can-prepare",
      },
      {
        title: "Managed IT vs. IT Compliance Services: What's the Difference and Do You Need Both?",
        link: "/resources/managed-it-vs-it-compliance-services-whats-the-difference-and-do-you-need-both",
      },
    ],
  },
];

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
            Pick the Problem That Sounds Like Yours
          </h2>
          <p className="text-[#4a5e78] text-base max-w-2xl mx-auto leading-relaxed">
            Start with the door that matches your seat. Each one leads to a free tool first, then two articles written for that role. No sales call, no obligation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto mb-10">
          {personas.map((persona) => (
            <article
              key={persona.role}
              data-testid={persona.testid}
              className="flex flex-col rounded-xl border-2 border-[#0077B3]/30 bg-[#eef4fa] hover:border-[#0077B3] hover:shadow-lg hover:shadow-[#0077B3]/10 transition-all duration-300 p-7 text-left"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#0077B3] mb-5">
                <persona.icon className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0077B3] mb-2">{persona.role}</p>
              <h3 className="text-[#0a1220] font-bold text-xl leading-snug mb-6 flex-1" style={{ fontFamily: "Outfit" }}>
                {persona.problem}
              </h3>
              <Link
                to={persona.toolLink}
                aria-label={`${persona.toolCta}: ${persona.toolLabel}`}
                className="group inline-flex items-center justify-between gap-2 rounded-lg bg-[#0077B3] px-4 py-3 text-white font-bold text-sm hover:bg-[#00639a] transition-colors mb-6"
              >
                <span>
                  {persona.toolLabel}
                  <span className="block text-xs font-semibold text-white/80">{persona.toolCta}</span>
                </span>
                <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#4a5e78] mb-3">
                <BookOpen className="w-4 h-4 text-[#0077B3]" aria-hidden="true" /> Read next
              </p>
              <ul className="space-y-3">
                {persona.articles.map((article) => (
                  <li key={article.link}>
                    <Link
                      to={article.link}
                      className="group flex items-start gap-1.5 text-sm font-semibold leading-snug text-[#0a1220] hover:text-[#0077B3] transition-colors"
                    >
                      <span className="flex-1">{article.title}</span>
                      <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 text-[#0077B3] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="max-w-6xl mx-auto">
          <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-[#4a5e78] mb-4">
            Or go straight to any of the five free tools
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {tools.map((tool) => (
              <Link
                key={tool.title}
                to={tool.link}
                data-testid={tool.testid}
                aria-label={`${tool.cta}: ${tool.title}. ${tool.desc}`}
                className="group flex items-center gap-3 rounded-lg border border-[#dbe7f2] bg-[#f7fafc] hover:border-[#0077B3] hover:shadow-md hover:shadow-[#0077B3]/10 transition-all duration-300 px-4 py-3 text-left"
              >
                <span className="w-9 h-9 shrink-0 flex items-center justify-center rounded-md bg-[#0077B3]/10 border border-[#0077B3]/20 group-hover:bg-[#0077B3] transition-colors">
                  <tool.icon className="w-4 h-4 text-[#0077B3] group-hover:text-white transition-colors" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[#0a1220] font-bold text-sm leading-tight">{tool.title}</span>
                  <span className="inline-flex items-center gap-1 text-[#0077B3] text-xs font-semibold">
                    {tool.cta} <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
