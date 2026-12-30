import { Link } from "react-router-dom";

// Managed IT only: company size fit, typical planning price ranges, and the
// industry tools we work with alongside client vendors. Every tool named
// here is already claimed on the matching industry page. Pricing ranges are
// the planning guidance already published in Veracity resources, not quotes.
const TOOL_GROUPS = [
  {
    title: "Construction",
    tools: ["Procore", "Sage 300 CRE", "Bluebeam Revu", "PlanGrid", "Autodesk BIM 360", "Viewpoint Vista"],
    note: "We harden Procore and Sage permissions, secure integrations between platforms, and protect field devices and BIM model data.",
  },
  {
    title: "Financial Services",
    tools: ["Bloomberg Terminal", "Salesforce Financial Cloud", "Orion", "Black Diamond", "Schwab Advisor Center", "Fidelity WealthCentral"],
    note: "We secure access, logging, and vendor integrations around the platforms advisors and operations teams run every day.",
  },
  {
    title: "Manufacturing",
    tools: ["SAP ERP", "Epicor", "Siemens SCADA", "Rockwell/Allen-Bradley", "MES Systems", "Wonderware InTouch"],
    note: "We segment office IT from plant-floor OT, secure ERP access, and test ERP backups independently from general IT backups.",
  },
  {
    title: "Core Business Platforms",
    tools: ["Microsoft 365", "Microsoft Copilot", "SharePoint", "OneDrive"],
    note: "Tenant configuration, permission cleanup, and sensitivity labeling so collaboration and AI tools do not surface sensitive files to the wrong people.",
  },
];

export default function ServiceManagedExtras() {
  return (
    <>
      <section data-testid="managed-it-fit-pricing" className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="overline text-[#0077B3] mb-4">Who This Fits, and What It Costs</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6" style={{ fontFamily: "Outfit" }}>
            Built for organizations of 10 to 300 users
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <p className="text-base text-[#c7d5e4] leading-relaxed mb-4">
                Veracity managed IT is built for organizations of 10 to 300 users, especially in financial
                services, commercial construction, manufacturing, and other high-compliance industries. That is
                the size where technology and security demands outgrow break-fix support, but a full internal
                IT and security team is hard to justify.
              </p>
              <p className="text-base text-[#c7d5e4] leading-relaxed">
                Most clients are on a flat monthly rate based on user and device count and service scope, so IT
                costs are predictable rather than reactive break-fix billing. A typical onboarding runs 2 to 4
                weeks, including a full environment audit, documentation, and monitoring deployment.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white mb-4">Typical planning ranges</h3>
              <ul className="space-y-3 text-base text-[#c7d5e4] leading-relaxed">
                <li>
                  <span className="text-white font-semibold">$125 to $175 per user per month</span> is the typical
                  planning range in our published pricing guidance for financial, construction, and manufacturing
                  firms in Minneapolis.
                </li>
                <li>
                  <span className="text-white font-semibold">$100 to $250 per user per month</span> is the broader
                  Minnesota range in our pricing guide, depending on scope.
                </li>
                <li>
                  Where you land depends on scope, compliance requirements, locations, and environment
                  complexity. Hardware, project work, and specialized software are commonly separate.
                </li>
              </ul>
              <p className="text-sm text-[#94a8be] mt-4">
                These are planning ranges, not quotes. An assessment of your environment sets the final flat fee.{" "}
                <Link to="/answers/flat-fee-managed-it-cost-50-users" className="text-[#7fc4e8] underline underline-offset-4 hover:text-white">
                  See the 50-user cost breakdown
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section data-testid="managed-it-supported-tools" className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="overline text-[#0077B3] mb-4">Supported Tools</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6" style={{ fontFamily: "Outfit" }}>
            Tools we work with, alongside your vendors
          </h2>
          <p className="text-base text-[#c7d5e4] leading-relaxed max-w-3xl mb-10">
            Your team already runs on industry platforms. We support the IT around them: access controls,
            integrations, device security, monitoring, and backups, working alongside your software vendors
            rather than replacing them.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOOL_GROUPS.map((group) => (
              <div key={group.title} className="bg-white/5 border border-white/10 rounded-lg p-6">
                <h3 className="text-lg font-bold text-white mb-3">{group.title}</h3>
                <ul className="flex flex-wrap gap-2 mb-4">
                  {group.tools.map((tool) => (
                    <li key={tool} className="text-sm text-white border border-white/15 rounded px-3 py-1">
                      {tool}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-[#94a8be] leading-relaxed">{group.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
