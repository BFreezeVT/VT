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
      "Ten questions on infrastructure, cybersecurity, compliance, and continuity. Your score appears the moment you finish, and the full breakdown is yours to keep whether we ever talk or not.",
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
      "Ten questions on AI readiness and AI risk together: data, tools, vendors, policy, and people. Your score appears the moment you finish, and the full breakdown is yours to keep whether we ever talk or not.",
    questions: [
      q("ai_tools_in_use", "AI Usage", "Which AI tools are employees already using, approved or not?", [
        ["Known list, approved and governed", 0],
        ["Some employees use AI informally", 5],
        ["Unknown, or no AI usage or awareness", 10],
      ]),
      q("vendor_ai", "Vendor AI Risk", "Do you know which vendor tools have embedded AI features processing your data, and how that data is handled?", [
        ["Inventoried, data handling reviewed for each", 0],
        ["Aware of some, data handling unclear", 5],
        ["Unknown, vendors added AI without review", 10],
      ]),
      q("data_exposure", "Data Exposure", "Can sensitive client or company data be pasted or uploaded into public AI tools?", [
        ["Blocked or controlled, approved tools only", 0],
        ["Policy says no, nothing enforces it", 5],
        ["No controls, tools are wide open", 10],
      ]),
      q("ai_policy", "AI Governance", "Does a written AI acceptable use policy exist, with an approved tools list?", [
        ["Yes, written, shared, and enforced", 0],
        ["Drafted or informal only", 5],
        ["No written policy", 10],
      ]),
      q("ai_compliance", "AI Compliance", "How does AI use line up with your compliance obligations (SOC 2, HIPAA, CMMC, or similar)?", [
        ["Mapped and documented for auditors and clients", 0],
        ["Considered informally, not documented", 5],
        ["Not yet considered", 10],
      ]),
      q("copilot_readiness", "Microsoft Copilot Readiness", "Are SharePoint and OneDrive permissions clean enough for Copilot?", [
        ["Permissions reviewed and least-privilege", 0],
        ["Permissions exist but have not been audited", 5],
        ["Everyone can see almost everything", 10],
      ]),
      q("data_location", "Data Readiness", "Where does company data live, and who can access what?", [
        ["Centralized, access controlled by role", 0],
        ["Spread across tools, partial visibility", 5],
        ["Scattered, limited or no visibility", 10],
      ]),
      q("ai_oversight", "AI Accuracy and Oversight", "When AI produces work, who checks it for accuracy before it reaches clients or decisions?", [
        ["Human review built into every AI workflow", 0],
        ["Checked sometimes, depends on the person", 5],
        ["AI output used as-is, no review step", 10],
      ]),
      q("automation_candidate", "Workflow Automation", "Which repetitive workflow would automation help first?", [
        ["Identified, with volume and cost known", 0],
        ["Candidates in mind, not yet measured", 5],
        ["Not yet considered", 10],
      ]),
      q("ai_readiness", "AI Readiness", "Is there an owner and a roadmap for AI adoption tied to business outcomes?", [
        ["Yes, owner named and roadmap reviewed", 0],
        ["Interest exists, no owner or roadmap yet", 5],
        ["No starting point yet", 10],
      ]),
    ],
  },
};

export const GAP_GUIDANCE = {
  "Technology Infrastructure": "Aging or inconsistent infrastructure quietly taxes every workday. Standardizing core equipment is usually the fastest reliability win.",
  "Managed IT Maturity": "Break-fix support means problems set the agenda. Proactive management flips that, issues get caught before staff notice them.",
  "Cybersecurity Readiness": "Basic protection leaves the most common attack paths open. Layered, monitored security closes the paths a single bad click can open.",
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
  "Vendor AI Risk": "Vendor-embedded AI quietly processes company data. Knowing which tools do it, and on what terms, prevents surprise exposure.",
  "Data Exposure": "One paste of client data into a public chatbot can become a compliance event. Controls beat intentions.",
  "AI Compliance": "When a client or auditor asks how AI touches their data, a documented answer is ready instead of improvised.",
  "AI Accuracy and Oversight": "Unreviewed AI output carries errors straight to clients. A human check keeps speed without the embarrassment.",
};

// Severity bands shared by overall and per-area scores.
export function getSeverityBand(score) {
  if (score >= 80) return { label: "Strong", color: "#10b981" };
  if (score >= 50) return { label: "Needs attention", color: "#f59e0b" };
  return { label: "Address first", color: "#dc2626" };
}

// Per-area fix guidance: the risk in plain business language, concrete
// steps to navigate the fix, and the Veracity service area that maps to it.
// Links point to existing service pages only.
const fix = (risk, steps, serviceName, servicePath) => ({ risk, steps, serviceName, servicePath });

export const AREA_FIX_GUIDANCE = {
  "Technology Infrastructure": fix(
    "Aging or inconsistent core technology causes slow days, surprise failures, and staff workarounds that quietly cost capacity.",
    ["Inventory network, server, and workstation age and warranty status.", "Standardize replacements on a rolling schedule instead of emergency buys.", "Confirm the network supports current head count and cloud tools."],
    "Technology Implementation", "/services/managed-it-services"),
  "Managed IT Maturity": fix(
    "Break-fix support means problems set the agenda and small issues become outages before anyone owns them.",
    ["Name one owner for day-to-day IT, internal or managed.", "Move patching, monitoring, and backups to a proactive schedule.", "Track repeat issues so root causes get fixed, not just symptoms."],
    "Proactive Technology Management", "/services/managed-it-services"),
  "Cybersecurity Readiness": fix(
    "Basic protection leaves the most common attack paths, phishing and ransomware, open to a single bad click.",
    ["Layer endpoint protection, email filtering, and monitoring.", "Test staff with phishing simulations and short training.", "Review cyber insurance requirements against current controls."],
    "Security, Continuity, and Infrastructure Services", "/services/cybersecurity-services"),
  "Compliance Readiness": fix(
    "Documentation gaps are where audit findings and lost deals come from, especially when clients ask for proof.",
    ["List the frameworks that apply, such as SOC 2, HIPAA, or CMMC.", "Document policies and evidence in one place, kept current.", "Close the highest-risk gaps before an auditor or client asks."],
    "Security, Continuity, and Infrastructure Services", "/services/compliance-services"),
  "Business Continuity": fix(
    "Recovery speed decides whether an outage is an inconvenience or a revenue event with payroll still running.",
    ["Define how long the business can be down before it hurts.", "Put a written recovery plan in place with owners and order of restore.", "Test the plan at least once a year."],
    "Security, Continuity, and Infrastructure Services", "/services/disaster-recovery-business-continuity"),
  "Strategic Technology Planning": fix(
    "Reactive purchasing costs more over time and leaves leadership surprised by replacements and renewals.",
    ["Build a 12 to 24 month technology roadmap tied to business goals.", "Budget replacements and renewals before they become emergencies.", "Review the roadmap with leadership quarterly."],
    "Strategic Technology and vCIO Services", "/services/it-consulting-vcio"),
  "Backup and Recovery": fix(
    "Untested backups are a hope, not a plan. The first real test should not be the day of a ransomware event.",
    ["Confirm backups cover servers, cloud data, and email.", "Run and document a restore test within the next 90 days.", "Keep one copy isolated from the main network."],
    "Security, Continuity, and Infrastructure Services", "/services/disaster-recovery-business-continuity"),
  "Access Security": fix(
    "Missing MFA and lingering former-employee or vendor accounts are the easiest doors for attackers, and the cheapest to close.",
    ["Enforce MFA on email, remote access, and admin accounts first.", "Remove or disable accounts the same day someone leaves.", "Review vendor access quarterly and cut what is not needed."],
    "Security, Continuity, and Infrastructure Services", "/services/cybersecurity-services"),
  "AI Readiness": fix(
    "Uneven foundations mean AI spending lands on scattered data and unclear ownership, so results disappoint.",
    ["Pick one or two use cases tied to a measurable business outcome.", "Confirm data quality and access for those use cases first.", "Name an owner for AI adoption and results."],
    "AI as a Service", "/ai-readiness-assessment"),
  "AI Governance": fix(
    "Informal guidelines rarely hold when someone pastes client data into a chatbot. One leak can become a compliance event.",
    ["Publish a written AI acceptable use policy.", "Maintain an approved tools list with data handling rules.", "Train staff on what data never goes into AI tools."],
    "AI as a Service", "/ai-governance"),
  "AI Security": fix(
    "Uncontrolled AI tools leak data quietly, often through well-meaning employees trying to move faster.",
    ["Standardize on approved tools with data controls enforced.", "Block or monitor unapproved AI services on the network.", "Review what data each approved tool can access."],
    "AI as a Service", "/ai-governance"),
  "AI Risk Management": fix(
    "Uninventoried AI risk becomes compliance and accuracy risk, discovered by a client or auditor instead of leadership.",
    ["Inventory where AI is used across the business.", "Rate each use by data sensitivity and client exposure.", "Assign owners and review the inventory quarterly."],
    "AI as a Service", "/ai-readiness-assessment"),
  "Microsoft Copilot Readiness": fix(
    "Copilot surfaces whatever permissions allow. Loose SharePoint and OneDrive access can expose files people should not see.",
    ["Audit SharePoint and OneDrive permissions before rollout.", "Apply least-privilege access by role and department.", "Pilot Copilot with one group, then expand."],
    "AI as a Service", "/microsoft-copilot-readiness"),
  "Workflow Automation": fix(
    "Manual repetition is a hidden tax on capacity. Skilled staff spend hours on work software can do in minutes.",
    ["Measure the highest-volume repetitive workflow first.", "Automate that one workflow and track hours returned.", "Use the win to fund the next automation."],
    "AI as a Service", "/ai-automation-consulting"),
  "AI Usage": fix(
    "Informal AI use is the risky middle: employees get the productivity, the business carries the exposure.",
    ["Survey which AI tools employees already use.", "Bring the useful ones under approved, governed accounts.", "Set clear rules for client and company data."],
    "AI as a Service", "/ai-governance"),
  "Vendor AI Risk": fix(
    "CRM, email, and project tools keep adding AI features that process company data, often without clear disclosure or retention limits.",
    ["Inventory vendor tools with embedded AI features.", "Review each vendor data handling, retention, and training terms.", "Turn off or contractually control features that touch sensitive data."],
    "AI as a Service", "/ai-readiness-assessment"),
  "Data Exposure": fix(
    "A single employee pasting client data into a public chatbot can create a compliance violation no traditional audit catches.",
    ["Standardize on approved AI tools with data controls enforced.", "Block or monitor public AI services for sensitive data.", "Train staff on what data never goes into AI tools."],
    "AI as a Service", "/ai-governance"),
  "AI Compliance": fix(
    "AI usage that conflicts with SOC 2, HIPAA, or CMMC obligations becomes an audit finding or a lost client questionnaire.",
    ["Map AI use cases against the frameworks that apply.", "Document approved tools, data rules, and owners.", "Keep evidence current so client questions get fast answers."],
    "AI as a Service", "/ai-governance"),
  "AI Accuracy and Oversight": fix(
    "Over-reliance on unmonitored automation fails silently or sends inaccurate output to clients and decisions.",
    ["Add a human review step to every client-facing AI workflow.", "Spot-check AI output quality on a schedule.", "Assign an owner for each automated process."],
    "AI as a Service", "/ai-governance"),
  "Data Readiness": fix(
    "Scattered data limits every AI and reporting effort, and makes access control nearly impossible to prove.",
    ["Centralize company data into managed locations.", "Set role-based access and remove broad sharing links.", "Clean up duplicates and stale files before AI rollout."],
    "AI as a Service", "/ai-governance"),
};

// Exposure math: only arithmetic on numbers the visitor provides.
// No savings percentages are claimed, because we cannot know them from
// ten answers. Returns null when inputs are missing so the UI can ask
// for the input instead of fabricating a figure.
export function estimateDowntimeExposure({ hourlyCost, hoursPerYear } = {}) {
  const cost = Number(hourlyCost);
  const hours = Number(hoursPerYear);
  if (!Number.isFinite(cost) || cost <= 0 || !Number.isFinite(hours) || hours <= 0) return null;
  return {
    annualExposure: cost * hours,
    assumptions: "That is exposure, not a savings claim. How much of it stronger continuity would avoid depends on what is causing the downtime, which is exactly what a closer look would pin down.",
  };
}

export function estimateAutomationHours({ hoursPerWeek, hourlyRate } = {}) {
  const hours = Number(hoursPerWeek);
  const rate = Number(hourlyRate);
  if (!Number.isFinite(hours) || hours <= 0 || !Number.isFinite(rate) || rate <= 0) return null;
  const annualHours = hours * 52;
  return {
    annualHours,
    annualCost: Math.round(annualHours * rate),
    assumptions: "That is the size of the repetitive workload, not a savings claim. How much of it automation can responsibly take on depends on the workflow, which is exactly what a closer look would pin down.",
  };
}
