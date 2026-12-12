// Two assessment doors sharing one intake and one engine (December 2026).
// The old hybrid 12-area assessment split into Business Technology (6 areas)
// and AI Readiness (6 areas), each plus 4 new questions, for 10 scored
// questions per track. Intake (industry, head count, role) is unscored.
// Scores run 0 (strong) to 10 (gap) per question, matching the prior engine.

export const INTAKE_QUESTIONS = [
  {
    id: "industry",
    text: "What industry is your business in?",
    options: ["Construction", "Financial Services", "Manufacturing", "High-Compliance", "Other"],
  },
  {
    id: "team_size",
    text: "How many people are on your team?",
    options: ["1-10", "11-50", "51-200", "200+"],
  },
  {
    id: "role",
    text: "What best describes your role?",
    options: ["Owner / CEO", "CFO / Controller", "Operations", "Compliance / IT", "Other"],
  },
];

const q = (id, area, text, options) => ({
  id,
  area,
  text,
  options: options.map(([t, score]) => ({ text: t, score })),
});

export const ASSESSMENT_TRACKS = {
  technology: {
    id: "technology",
    name: "Business Technology Assessment",
    shortName: "Technology Assessment",
    sourcePage: "business-technology-assessment",
    intro:
      "Score your infrastructure, cybersecurity, compliance, and continuity across 10 questions in about 3 minutes. Results appear on screen immediately after submission.",
    questions: [
      q("infrastructure", "Technology Infrastructure", "How current and reliable is your core technology (network, servers, workstations)?", [
        ["Current, standardized, and reliable", 0],
        ["Mostly current, some aging equipment", 5],
        ["Aging, inconsistent, or frequently down", 10],
      ]),
      q("managed_it", "Managed IT Maturity", "How is day-to-day IT support handled?", [
        ["Proactive managed support with clear ownership", 0],
        ["Break-fix help when something fails", 5],
        ["Whoever is available, no real owner", 10],
      ]),
      q("cybersecurity", "Cybersecurity Readiness", "How would you rate your protection against ransomware and phishing?", [
        ["Layered protection, tested and monitored", 0],
        ["Basic antivirus and firewall only", 5],
        ["Unsure what protection is in place", 10],
      ]),
      q("compliance", "Compliance Readiness", "How audit-ready is your compliance documentation (SOC 2, HIPAA, CMMC, or similar)?", [
        ["Fully documented and audit-ready", 0],
        ["Some documentation, but gaps exist", 5],
        ["Not audit-ready / no formal process", 10],
      ]),
      q("continuity", "Business Continuity", "If your systems went down today, how quickly could you recover?", [
        ["Within hours, tested plan in place", 0],
        ["Within days, some planning done", 5],
        ["Unsure, no tested plan", 10],
      ]),
      q("strategy", "Strategic Technology Planning", "Does technology planning tie to business goals and budget?", [
        ["Yes, a roadmap reviewed with leadership", 0],
        ["Purchases happen as needs arise", 5],
        ["No plan, technology is reactive", 10],
      ]),
      q("backup_restore", "Backup and Recovery", "When was the last successful backup restore test?", [
        ["Within the last 90 days, documented", 0],
        ["Backups run, but restores are untested", 5],
        ["No regular backups, or unsure", 10],
      ]),
      q("mfa_coverage", "Access Security", "What percentage of accounts require MFA, including email and remote access?", [
        ["100 percent, enforced everywhere", 0],
        ["Some accounts, not enforced for all", 5],
        ["Little or no MFA", 10],
      ]),
      q("offboarding", "Access Security", "How quickly are former employee and vendor accounts removed?", [
        ["Same day, through a documented process", 0],
        ["Within a week or so, manually", 5],
        ["No consistent process, some accounts linger", 10],
      ]),
      q("downtime_cost", "Business Continuity", "What does one hour of downtime cost your business?", [
        ["Known number, planned for in decisions", 0],
        ["Rough estimate, never calculated precisely", 5],
        ["Unknown, never been calculated", 10],
      ]),
    ],
  },
  ai: {
    id: "ai",
    name: "AI Readiness Assessment",
    shortName: "AI Readiness Assessment",
    sourcePage: "ai-readiness-assessment",
    intro:
      "Score your data, tools, policy, and people across 10 questions in about 3 minutes. Results appear on screen immediately after submission.",
    questions: [
      q("ai_readiness", "AI Readiness", "How prepared is your organization to adopt AI safely and effectively?", [
        ["Prepared, with data and leadership aligned", 0],
        ["Interested, but foundations are uneven", 5],
        ["Not prepared, no starting point yet", 10],
      ]),
      q("ai_governance", "AI Governance", "Do you have policies governing AI use in your organization?", [
        ["Yes, formal AI governance", 0],
        ["Informal guidelines", 5],
        ["No policies at all", 10],
      ]),
      q("ai_security", "AI Security", "How are AI tools secured against data leakage?", [
        ["Approved tools with data controls enforced", 0],
        ["Some controls, inconsistently applied", 5],
        ["No controls, tools are wide open", 10],
      ]),
      q("ai_risk", "AI Risk Management", "How well do you understand your AI-related risks (shadow AI, compliance, accuracy)?", [
        ["Risks inventoried and managed", 0],
        ["Aware of risks, not yet managed", 5],
        ["Risks not yet considered", 10],
      ]),
      q("copilot_readiness", "Microsoft Copilot Readiness", "Are SharePoint and OneDrive permissions clean enough for Copilot?", [
        ["Permissions reviewed and least-privilege", 0],
        ["Permissions exist but have not been audited", 5],
        ["Everyone can see almost everything", 10],
      ]),
      q("workflow_automation", "Workflow Automation", "How much repetitive work is automated today?", [
        ["Automated workflows across departments", 0],
        ["Some automation in select areas", 5],
        ["Little to no automation", 10],
      ]),
      q("ai_tools_in_use", "AI Usage", "Which AI tools are employees already using, approved or not?", [
        ["Known list, approved and governed", 0],
        ["Some employees use AI informally", 5],
        ["Unknown, or no AI usage or awareness", 10],
      ]),
      q("ai_policy", "AI Governance", "Does a written AI acceptable use policy exist?", [
        ["Yes, written, shared, and enforced", 0],
        ["Drafted or informal only", 5],
        ["No written policy", 10],
      ]),
      q("data_location", "Data Readiness", "Where does company data live, and who can access what?", [
        ["Centralized, access controlled by role", 0],
        ["Spread across tools, partial visibility", 5],
        ["Scattered, limited or no visibility", 10],
      ]),
      q("automation_candidate", "Workflow Automation", "Which repetitive workflow would automation help first?", [
        ["Identified, with volume and cost known", 0],
        ["Candidates in mind, not yet measured", 5],
        ["Not yet considered", 10],
      ]),
    ],
  },
};

export const GAP_GUIDANCE = {
  "Technology Infrastructure": "Aging or inconsistent infrastructure quietly taxes every workday. Standardizing core equipment is usually the fastest reliability win.",
  "Managed IT Maturity": "Break-fix support means problems set the agenda. Proactive management flips that, issues get caught before staff notice them.",
  "Cybersecurity Readiness": "Basic protection leaves the most common attack paths open. Layered, monitored security is the baseline insurers and auditors now expect.",
  "Compliance Readiness": "Documentation gaps are where audit findings come from. Closing them early turns an audit into a formality instead of a fire drill.",
  "Business Continuity": "Recovery speed decides whether an outage is an inconvenience or a revenue event. A tested plan is the difference.",
  "Strategic Technology Planning": "Reactive purchasing costs more over time. A roadmap ties spend to business goals and ends surprise replacements.",
  "Backup and Recovery": "Untested backups are a hope, not a plan. Restore tests prove recovery works before the day it has to.",
  "Access Security": "Access gaps, MFA and lingering accounts, are the easiest doors for attackers and the cheapest to close.",
  "AI Readiness": "Readiness gaps compound. Data, leadership, and use cases aligned first makes every AI dollar work harder.",
  "AI Governance": "Informal guidelines rarely hold when someone pastes client data into a chatbot. Written governance protects the productivity gains.",
  "AI Security": "Uncontrolled AI tools leak data quietly. Approved tools with data controls keep the speed and drop the exposure.",
  "AI Risk Management": "Uninventoried AI risk becomes compliance risk. Knowing where AI touches the business is step one.",
  "Microsoft Copilot Readiness": "Copilot surfaces whatever permissions allow. Cleaning up SharePoint and OneDrive access first prevents embarrassing exposure.",
  "Workflow Automation": "Manual repetition is a hidden tax on capacity. Automating the highest-volume workflow pays back first.",
  "AI Usage": "Informal AI use is the risky middle. Employees get the productivity, the business gets the exposure.",
  "Data Readiness": "Scattered data limits every AI and reporting effort. Centralizing with role-based access unlocks both.",
};
