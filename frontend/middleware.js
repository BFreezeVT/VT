/* Routing Middleware: return a genuine HTTP 404 for unknown URLs instead of the
   SPA shell with HTTP 200 (soft 404). Known routes and static assets pass
   through untouched. Any failure inside this middleware fails open (the
   request continues to the app) so a middleware error can never take the
   site down.

   Platform convention (Vercel Routing Middleware): this file must be a
   default export, pass-through uses the next() helper from
   @vercel/functions, and it is wired explicitly in vercel.json via
   proxy.entrypoint. The previous version used the legacy Next.js named
   export and returned undefined for pass-through, so Vercel never ran it. */

import { next } from "@vercel/functions";

const STATIC_ROUTES = new Set([
  "/",
  "/service-areas",
  "/business-technology-assessment",
  "/resources",
  "/cyber-risk-scorecard",
  "/ai-roi-preview",
  "/human-risk-simulation",
  "/client-success",
  "/about",
  "/privacy-policy",
  "/careers",
  "/testimonials",
  "/2-free-hours",
  "/aspirin",
  "/free-network-assessment",
  "/initial-consultation",
  "/it-buyers-guide",
  "/cyber-security-tip-of-the-week",
  "/mastering-ai",
  "/maximizing-ai",
  "/cybersecurity-that-works",
  "/airia-request",
  "/contact",
  "/discovery-call",
  "/soc-2-compliance",
  "/press-releases",
  "/support-center",
  "/referral-program",
  "/services",
  "/industries",
]);

// Single-segment AI landing pages served by the /:aiSlug catch-all route.
const AI_SLUGS = new Set([
  "ai-readiness-assessment",
  "ai-governance",
  "ai-risk-assessment",
  "ai-security-assessment",
  "microsoft-copilot-readiness",
  "ai-policy-development",
  "ai-data-governance",
  "shadow-ai-risk-assessment",
  "ai-automation-consulting",
  "ai-adoption-strategy",
  "responsible-ai-consulting",
]);

// Two-segment dynamic routes: /service-areas/<slug>, /industries/<slug>,
// /services/<slug>, /resources/<slug>. Only a slug in the set for its
// prefix passes through; an unknown slug gets a genuine 404 instead of the
// homepage snapshot (soft 404). The sets are generated from the repo by
// node scripts/generate-middleware-slugs.js; regenerate them whenever a
// slug is added, removed or renamed, or a legacy redirect is added.

// BEGIN GENERATED SLUG SETS (do not edit by hand; run node scripts/generate-middleware-slugs.js)
// Valid slugs under the dynamic-route prefixes. A slug not in the set
// for its prefix gets a genuine 404 instead of the homepage snapshot.
const CITY_SLUGS = new Set([
  "albertville-mn",
  "albertville-mn-it-services-support",
  "andover-mn",
  "andover-mn-it-services-support",
  "anoka-mn",
  "anoka-mn-it-services-support",
  "apple-valley-mn",
  "apple-valley-mn-it-services-support",
  "belle-plaine-mn",
  "blaine-mn",
  "blaine-mn-it-services-support",
  "bloomington-mn",
  "bloomington-mn-it-services-support",
  "brooklyn-park-mn",
  "brooklyn-park-mn-it-services-support",
  "buffalo-mn",
  "burnsville-mn",
  "burnsville-mn-it-services-support",
  "champlin-mn",
  "champlin-mn-it-services-support",
  "chanhassen-mn",
  "chanhassen-mn-it-services-support",
  "chaska-mn",
  "chaska-mn-it-services-support",
  "coon-rapids-mn",
  "coon-rapids-mn-it-services-support",
  "delano-mn",
  "eagan-mn",
  "eagan-mn-it-services-support",
  "eden-prairie-mn",
  "eden-prairie-mn-it-services-support",
  "edina-mn",
  "edina-mn-it-services-support",
  "elk-river-mn",
  "elk-river-mn-it-services-support",
  "excelsior-mn",
  "excelsior-mn-it-services-support",
  "faribault-mn",
  "forest-lake-mn",
  "golden-valley-mn",
  "golden-valley-mn-it-services-support",
  "hastings-mn",
  "hopkins-mn",
  "hopkins-mn-it-services-support",
  "hutchinson-mn",
  "jordan-mn",
  "lakeville-mn",
  "lakeville-mn-it-services-support",
  "le-sueur-mn",
  "litchfield-mn",
  "mankato-mn",
  "maple-grove-mn",
  "maple-grove-mn-it-services-support",
  "medina-mn",
  "medina-mn-it-services-support",
  "minneapolis-it-services-support",
  "minneapolis-mn",
  "minnetonka-it-services-support",
  "minnetonka-mn",
  "minnetrista-mn",
  "minnetrista-mn-it-services-support",
  "monticello-mn",
  "mound-mn",
  "mound-mn-it-services-support",
  "new-prague-mn",
  "new-ulm-mn",
  "north-branch-mn",
  "northfield-mn",
  "norwood-young-america-mn",
  "orono-mn",
  "orono-mn-it-services-support",
  "plymouth-mn",
  "plymouth-mn-it-services-support",
  "prior-lake-mn",
  "prior-lake-mn-it-services-support",
  "richfield-mn",
  "richfield-mn-it-services-support",
  "rogers-mn",
  "rogers-mn-it-services-support",
  "roseville-mn",
  "roseville-mn-it-services-support",
  "savage-mn",
  "savage-mn-it-services-support",
  "shakopee-mn",
  "shakopee-mn-it-services-support",
  "st-cloud-mn",
  "st-cloud-mn-it-services-support",
  "st-louis-park-it-services-support",
  "st-louis-park-mn",
  "st-michael-mn",
  "st-paul-it-services-support",
  "st-paul-mn",
  "st-peter-mn",
  "stillwater-mn",
  "stillwater-mn-it-services-support",
  "twin-cities-it-services-support",
  "twin-cities-mn",
  "vadnais-heights-mn",
  "vadnais-heights-mn-it-services-support",
  "victoria-mn",
  "victoria-mn-it-services-support",
  "waconia-mn",
  "waconia-mn-it-services-support",
  "wayzata-mn",
  "wayzata-mn-it-services-support",
  "white-bear-lake-mn",
  "white-bear-lake-mn-it-services-support",
  "woodbury-mn",
  "woodbury-mn-it-services-support",
  "zimmerman-mn",
]);

const INDUSTRY_SLUGS = new Set([
  "financial-it-support",
  "construction-it-support",
  "manufacturing-it-support",
  "high-compliance-it-support",
]);

const SERVICE_SLUGS = new Set([
  "managed-it-services",
  "cybersecurity-services",
  "disaster-recovery-business-continuity",
  "it-consulting-vcio",
  "compliance-services",
]);

const BLOG_SLUGS = new Set([
  "10-warning-signs-of-medical-fraud-and-how-to-protect-yourself",
  "1password-breach-what-minnesota-businesses-should-do",
  "2025-cybersecurity-predictions-what-to-expect-and-how-to-prepare",
  "5-it-compliance-mistakes-minneapolis-businesses-make-and-how-to-fix-them-before-the-auditor-arrives",
  "5-options-if-your-windows-10-pc-fails-the-windows-11-compatibility-test",
  "5-questions-every-minneapolis-cfo-should-ask-before-approving-an-ai-budget",
  "5-signs-its-time-to-update-your-software-and-how-to-do-it-safely",
  "5-signs-of-changing-conditions-in-your-it-spending",
  "5-signs-your-business-is-reacting-instead-of-preparing",
  "5-signs-youre-due-for-a-tech-upgrade",
  "5-technology-upgrades-every-minneapolis-business-should-consider-this-year",
  "5-things-your-it-service-provider-should-help-you-forecast",
  "5-ways-skipping-backup-testing-can-disrupt-your-business",
  "5-ways-to-future-proof-your-business-technology-in-minneapolis",
  "6-free-cybersecurity-improvements-you-can-make-today",
  "6-questions-smart-companies-ask-their-it-provider-every-quarter",
  "6-things-every-incident-response-plan-needs",
  "6-ways-your-phone-is-tracking-you",
  "7-questions-you-should-be-asking-your-it-provider-every-quarter-but-probably-arent",
  "7-signs-its-time-to-replace-your-it-provider",
  "7-signs-your-it-provider-isnt-proactive",
  "a-rising-threat-every-business-owner-needs-to-take-seriously",
  "ai-cybersecurity-threats-2025",
  "ai-governance-for-financial-firms-minnesota",
  "ai-hackers-break-in-under-three-hours",
  "ai-tools-are-everywhere-heres-how-to-use-them-without-making-a-mess",
  "ai-tools-are-everywhere.heres-how-to-use-them-without-making-a-mess",
  "april-fools-jokes-are-over-but-these-scams-arent-fun-pranks",
  "are-your-smart-cameras-spying-on-you-what-to-know-before-you-plug-in",
  "avoid-a-holiday-tech-meltdown-with-better-it",
  "best-it-support-companies-for-commercial-construction-firms-in-minneapolis-what-to-look-for",
  "best-it-support-companies-for-financial-services-firms-in-minneapolis-what-to-look-for",
  "best-it-support-companies-for-manufacturing-firms-in-minneapolis-what-to-look-for",
  "business-email-compromise",
  "business-interrupted-the-unexpected-disaster-your-it-provider-should-be-planning-for",
  "chatgpt-vs-microsoft-copilot-vs-private-ai-which-is-right-for-your-minneapolis-business",
  "chatgpt-vs.microsoft-copilot-vs.private-ai-which-is-right-for-your-minneapolis-business",
  "cisa-patch-deadline-december-7-three-exploited-flaws",
  "cisco-firewall-vpn-flaw-exploited-december-2026-minnesota",
  "cmmc-compliance-guide-defense-contractors",
  "cmmc-phase-2-suspended-what-minnesota-defense-contractors-still-owe",
  "co-managed-it-vs-fully-managed-it",
  "co-managed-vs-fully-managed-it-which-model-fits-your-business-best",
  "co-managed-vs.fully-managed-it-which-model-fits-your-business-best",
  "compliance-gaps-costing-you-thousands",
  "cyber-hygiene-isnt-optional-anymore-how-to-clean-up-your-risk",
  "cyber-incident-in-st-paul-prompts-statewide-emergency",
  "cyber-incident-in-st.paul-prompts-statewide-emergency",
  "cyber-insurance-for-small-business-why-you-need-it-and-how-to-get-covered-in-2025",
  "cyber-insurance-renewal-2027-what-underwriters-require-minnesota",
  "cyber-insurance-requirements-checklist-minneapolis",
  "cyber-insurance-requirements-for-minnesota-construction-companies-what-contractors-need-to-know",
  "cyber-insurance-requirements-for-minnesota-manufacturing-companies-what-leaders-need-to-know",
  "cyber-insurance-requirements-in-minnesota-what-financial-firms-need-to-know",
  "cybercriminals-are-faking-data-breaches-how-ai-is-fueling-this-new-scam",
  "cybercriminals-love-tax-season-heres-how-to-protect-your-business",
  "cybersecurity-awareness-month-4-habits-every-workplace-needs",
  "cybersecurity-predictions-2027",
  "data-privacy-day-how-to-protect-your-business-from-costly-data-breaches",
  "december-2026-patch-tuesday-1329-fixes-two-exploited-zero-days",
  "disaster-recovery-planning",
  "dont-get-hooked-understanding-and-preventing-phishing-scams",
  "downtime-doesnt-just-cost-money-it-costs-trust",
  "dry-january-for-your-business-6-tech-habits-to-quit-cold-turkey",
  "ever-had-an-it-relationship-that-felt-like-a-bad-date",
  "exchange-zero-day-december-2026-owa-cve-2026-145693",
  "feeling-lucky-thats-not-how-well-run-businesses-operate",
  "financial-services-finra-sec-requirements",
  "financial-services-wire-fraud-prevention",
  "flat-fee-managed-it-services",
  "from-reactive-to-proactive-why-your-it-strategy-needs-an-upgrade",
  "fully-managed-it-vs.co-managed-it-which-is-best-for-a-construction-company",
  "fully-managed-it-vs.co-managed-it-which-is-best-for-a-financial-services-company",
  "fully-managed-it-vs.co-managed-it-which-is-best-for-a-manufacturing-company",
  "hackers-might-not-ransom-you-anymore-theyll-just-extort-you-instead",
  "hipaa-compliance-small-healthcare-practices",
  "holiday-scams-in-disguise-what-to-watch-out-for-when-donating-online",
  "holiday-tech-etiquette-for-small-businesses-or-how-not-to-accidentally-ruin-someones-day",
  "how-a-cup-of-coffee-can-take-down-your-entire-business",
  "how-ai-automation-are-transforming-small-businesses-in-minneapolis",
  "how-business-owners-can-eliminate-costly-tech-problems-immediately",
  "how-can-construction-companies-secure-job-trailers-field-devices-and-remote-teams",
  "how-can-contractors-reduce-project-delays-caused-by-it-problems",
  "how-can-manufacturers-reduce-downtime-caused-by-it-problems",
  "how-can-secure-ai-help-construction-firms-with-specs-submittals-and-daily-logs",
  "how-can-secure-ai-help-manufacturers-with-sops-maintenance-logs-and-quality-documentation",
  "how-digital-transformation-is-shaping-minneapoliss-business-landscape",
  "how-do-minneapolis-financial-firms-prepare-for-sec-cybersecurity-disclosure-and-compliance-requirements",
  "how-long-does-a-cybersecurity-risk-assessment-take",
  "how-msps-handle-emergency-it-situations-real-world-minneapolis-examples",
  "how-much-does-managed-it-cost-for-a-commercial-construction-company-in-minneapolis",
  "how-much-does-managed-it-cost-for-a-financial-advisory-firm-with-25-employees-in-minneapolis",
  "how-much-does-managed-it-cost-for-a-manufacturing-company-in-minneapolis",
  "how-often-should-construction-firms-review-cybersecurity-risk-backups-and-disaster-recovery",
  "how-often-should-financial-services-firms-conduct-security-risk-assessments-and-penetration-testing",
  "how-often-should-manufacturers-review-cybersecurity-risk-backups-and-disaster-recovery",
  "how-quickly-should-an-msp-respond-to-a-cybersecurity-incident-what-financial-firms-should-expect",
  "how-should-construction-companies-prepare-for-ransomware-and-business-email-compromise",
  "how-should-manufacturers-secure-erp-shop-floor-systems-and-remote-access",
  "how-should-manufacturing-companies-prepare-for-ransomware-and-business-email-compromise",
  "how-technology-can-help-minneapolis-startups-scale-faster",
  "how-to-beat-the-hackers-this-year",
  "how-to-build-a-security-aware-culture-employee-cybersecurity-training-that-actually-works",
  "how-to-choose-the-right-software-for-your-minneapolis-business",
  "how-to-write-an-ai-acceptable-use-policy-that-your-employees-will-actually-follow",
  "how-well-fix-it-later-turns-into-summer-fire-drills",
  "inside-look-how-hackers-use-ai-to-attack-your-business",
  "internal-it-vs-managed-service-provider",
  "is-multi-factor-authentication-enough-for-small-business",
  "is-your-business-ready-for-ai-a-10-point-readiness-checklist-for-minneapolis-smbs",
  "is-your-business-training-ai-how-to-hack-you",
  "is-your-printer-the-biggest-security-threat-in-your-office",
  "is-your-social-security-number-leaked-heres-how-to-find-out-and-what-to-do-next",
  "is-your-technology-running-your-business-or-ruining-your-mornings",
  "it-costs-to-plan-for-with-every-new-hire",
  "jpmorgan-visa-mastercard-vendor-breach-what-minnesota-firms-should-do",
  "lifestance-breach-vendor-access-minnesota",
  "managed-ai-vs-diy-ai-why-letting-employees-figure-it-out-is-costing-you-more-than-you-think",
  "managed-ai-vs.diy-ai-why-letting-employees-figure-it-out-is-costing-you-more-than-you-think",
  "managed-it-pricing-guide-minnesota-businesses",
  "managed-it-vs-it-compliance-services-whats-the-difference-and-do-you-need-both",
  "managed-it-vs.it-compliance-services-whats-the-difference-and-do-you-need-both",
  "manufacturing-ot-it-security-guide",
  "maximizing-workplace-productivity-with-a-year-end-tech-refresh",
  "mdr-vs-mssp-minneapolis-smb",
  "mfa-implementation-guide-business",
  "microsoft-365-scanner-email-password-shutoff-january-2027",
  "microsoft-copilot-techniques-to-boost-business-productivity",
  "microsoft-copilot-vs-chatgpt-for-business",
  "microsoft-emergency-iis-patch-december-2026-cve-2026-105519",
  "midyear-reality-check-whats-changed-in-your-systems-since-january",
  "minnesota-consumer-data-privacy-act-fines-polaris",
  "minnesota-paid-leave-payroll-tax-january-1-2027",
  "more-tools-wont-fix-your-weak-security",
  "msp-vs-break-fix-it-support",
  "national-clean-out-your-computer-day-declutter-your-computer-to-boost-productivity-and-security",
  "nemesiis-iis-exploitation-december-2026",
  "new-year-new-tech-top-it-upgrades-to-supercharge-your-business-in-2025",
  "new-years-resolutions-for-cybercriminals-spoiler-your-business-is-on-their-list",
  "optimizely-hack-178-websites-what-minnesota-businesses-should-check-now",
  "out-of-office-out-of-luck-what-happens-when-your-it-breaks-while-everyones-on-vacation",
  "outdated-technology-is-costing-your-organization-money",
  "prepare-for-compliance-audit",
  "ransomware-and-small-businesses",
  "ransomware-protection-construction-firms",
  "recent-cyber-attacks-highlight-the-urgency-of-strong-cybersecurity-for-all-businesses",
  "schools-out-cybercriminals-are-in",
  "shadow-ai-risks-business",
  "shadow-ai-vs.shadow-it-why-the-new-threat-to-your-business-data-is-sitting-in-your-browser",
  "shadow-it-how-employees-using-unauthorized-apps-could-be-putting-your-business-at-risk",
  "should-you-upgrade-or-replace-your-devices-a-guide-for-windows-10-users",
  "soc-2-compliance-guide-small-business",
  "spooked-by-ai-threats-heres-whats-actually-worth-worrying-about",
  "spring-break-mistakes-that-dont-involve-tequila",
  "spring-clean-your-computer-network",
  "spring-cleaning-for-your-technology",
  "stop-funding-these-3-tech-money-pits-take-your-family-to-hawaii-instead",
  "streamlining-operations-how-it-can-save-minneapolis-businesses-time-money",
  "tax-season-scams-are-starting-early-heres-the-one-that-hits-small-businesses-first",
  "tech-gifts-that-wont-end-up-in-a-drawer-unlike-last-years-mistake",
  "tech-trends-to-watch-in-minneapolis-in-2026",
  "tech-wins-that-actually-made-small-business-life-easier-this-year",
  "that-old-tech-youre-still-paying-for-it-every-month",
  "the-ai-implementation-timeline-what-to-expect-in-your-first-90-days-minneapolis-msp-perspective",
  "the-average-data-breach-now-costs-4-88-million-how-much-would-it-cost-you",
  "the-average-data-breach-now-costs-4.88-million-how-much-would-it-cost-you",
  "the-biggest-mistakes-i-see-business-owners-making-in-it-and-cybersecurity",
  "the-business-owners-guide-to-holiday-travel-that-wont-end-in-a-data-breach",
  "the-compliance-blind-spot-what-youre-missing-could-cost-you-thousands",
  "the-crowdstrike-outage-how-to-avoid-a-future-it-crisis",
  "the-dark-side-of-chatbots-whos-really-listening-to-your-conversations",
  "the-end-is-almost-here-windows-10-will-no-longer-be-supported-as-of-october-2025",
  "the-fake-vacation-e-mail-that-could-drain-your-bank-account",
  "the-first-week-mistake-nobody-plans-for",
  "the-hidden-bottleneck-killing-your-q1-productivity-its-not-your-people",
  "the-hidden-cost-of-cheap-it",
  "the-hidden-costs-of-waiting-why-you-cant-afford-to-delay-your-windows-10-upgrade",
  "the-hidden-costs-quietly-draining-your-it-budget",
  "the-hidden-dangers-of-shortcuts-in-it-security",
  "the-holiday-scam-that-cost-one-company-60-million-and-how-to-protect-yours",
  "the-longest-day-of-the-year-and-youre-still-out-of-time",
  "the-make-or-break-factor-failing-business-owners-often-miss",
  "the-most-common-business-disruptions-and-how-to-prepare-for-them",
  "the-most-dangerous-risks-in-your-business-dont-swim-on-the-surface",
  "the-one-business-resolution-that-actually-sticks-unlike-your-gym-membership",
  "the-one-button-that-could-save-your-digital-life",
  "the-real-cost-of-non-compliance-fines-lawsuits-and-reputational-damage-minneapolis-businesses-cant-afford",
  "the-recovery-mistakes-that-cost-small-businesses-the-most",
  "the-roi-of-managed-it-services-for-minneapolis-small-businesses",
  "the-secure-method-to-stop-phishing-e-mails",
  "the-top-5-data-breaches-of-2024-and-what-you-need-to-know-about-them",
  "the-truth-about-cybersecurity-every-business-leader-should-know",
  "think-your-cloud-data-is-safe-think-again",
  "top-5-it-companies-in-minneapolis",
  "top-collaboration-tools-for-minneapolis-teams-working-remotely",
  "vacation-travel-scams-are-up-900",
  "vcio-powers-strategic-growth",
  "was-your-information-compromised-from-the-national-public-data-breach",
  "watch-out-hackers-are-logging-in-not-breaking-in",
  "what-a-real-it-compliance-audit-looks-like-and-how-minneapolis-businesses-can-prepare",
  "what-actually-happens-during-a-cybersecurity-incident-response-and-why-the-first-hour-matters-most",
  "what-ai-cant-do-when-your-systems-go-down",
  "what-cybersecurity-controls-are-required-for-financial-services-firms-in-minnesota",
  "what-does-a-vcio-do-for-a-financial-services-firm-and-is-it-worth-the-investment",
  "what-happens-to-your-applications-when-windows-10-support-ends",
  "what-happens-to-your-business-if-you-fail-a-compliance-audit-a-step-by-step-breakdown",
  "what-happens-to-your-data-when-employees-use-chatgpt-at-work-the-risk-minneapolis-firms-cant-ignore",
  "what-is-ai-as-a-service-aiaas-a-plain-english-guide-for-minneapolis-business-owners",
  "what-is-dark-web-monitoring-minneapolis-business",
  "what-is-endpoint-detection-and-response-edr-and-does-your-minneapolis-business-need-it",
  "what-is-iso-27001",
  "what-is-osha-digital-recordkeeping-compliance",
  "what-is-soc-2-compliance",
  "what-is-the-average-cost-of-a-cybersecurity-incident-for-a-financial-services-firm",
  "what-questions-should-contractors-ask-before-hiring-an-msp",
  "what-questions-should-financial-advisors-ask-before-hiring-an-msp",
  "what-questions-should-manufacturers-ask-before-hiring-an-msp",
  "what-shadow-ai-really-costs-a-minneapolis-msps-breakdown-of-hidden-risks",
  "what-should-a-commercial-construction-companys-it-roadmap-include-over-the-next-12-months",
  "what-should-a-financial-services-firms-it-roadmap-include-over-the-next-12-months",
  "what-should-a-manufacturing-companys-it-roadmap-include-over-the-next-12-months",
  "when-should-you-switch-it-providers-7-warning-signs-for-smbs-in-minneapolis",
  "while-youre-out-of-office-theyre-just-getting-started",
  "why-do-commercial-construction-job-sites-need-a-construction-focused-msp",
  "why-do-manufacturing-companies-need-a-manufacturing-focused-msp",
  "why-minneapolis-financial-firms-are-prime-targets-for-cyberattacks-and-what-theyre-doing-about-it",
  "why-partnering-with-a-local-msp-is-the-right-move-for-minneapolis-businesses",
  "why-phishing-attacks-spike-in-august",
  "windows-10-support-ending-next-month-heres-what-it-means-for-you",
  "your-accountant-is-stressed-hackers-know-it",
  "your-ai-intern-just-started-whos-supervising-it",
  "your-biggest-cybersecurity-risk-might-be-inside-the-house",
  "your-business-tech-is-due-for-an-annual-physical",
  "your-kids-gaming-rig-could-survive-a-cyberattack-can-your-office",
  "your-password-is-the-key-under-the-doormat",
  "your-phone-can-be-tracked-and-its-easier-than-you-think",
  "your-vacation-auto-reply-might-be-a-hackers-favorite-e-mail",
  "zero-trust-architecture-explained",
  "zero-trust-architecture-for-manufacturers",
]);

const ANSWER_SLUGS = new Set([
  "flat-fee-managed-it-cost-50-users",
  "managed-it-twin-cities-manufacturer",
  "how-to-choose-msp-minneapolis",
  "soc-2-help-financial-services",
  "construction-it-compliance-minneapolis",
]);

const LEGACY_REDIRECTS = {
  "/contact-us": "/contact",
  "/discoverycall": "/discovery-call",
  "/resources/ai-tools-are-everywhere.heres-how-to-use-them-without-making-a-mess": "/resources/ai-tools-are-everywhere-heres-how-to-use-them-without-making-a-mess",
  "/resources/chatgpt-vs.microsoft-copilot-vs.private-ai-which-is-right-for-your-minneapolis-business": "/resources/chatgpt-vs-microsoft-copilot-vs-private-ai-which-is-right-for-your-minneapolis-business",
  "/resources/co-managed-vs.fully-managed-it-which-model-fits-your-business-best": "/resources/co-managed-vs-fully-managed-it-which-model-fits-your-business-best",
  "/resources/cyber-incident-in-st.paul-prompts-statewide-emergency": "/resources/cyber-incident-in-st-paul-prompts-statewide-emergency",
  "/resources/managed-ai-vs.diy-ai-why-letting-employees-figure-it-out-is-costing-you-more-than-you-think": "/resources/managed-ai-vs-diy-ai-why-letting-employees-figure-it-out-is-costing-you-more-than-you-think",
  "/resources/managed-it-vs.it-compliance-services-whats-the-difference-and-do-you-need-both": "/resources/managed-it-vs-it-compliance-services-whats-the-difference-and-do-you-need-both",
  "/resources/the-average-data-breach-now-costs-4.88-million-how-much-would-it-cost-you": "/resources/the-average-data-breach-now-costs-4-88-million-how-much-would-it-cost-you",
  "/service-areas/albertville-mn-it-services-support": "/service-areas/albertville-mn",
  "/service-areas/andover-mn-it-services-support": "/service-areas/andover-mn",
  "/service-areas/anoka-mn-it-services-support": "/service-areas/anoka-mn",
  "/service-areas/apple-valley-mn-it-services-support": "/service-areas/apple-valley-mn",
  "/service-areas/blaine-mn-it-services-support": "/service-areas/blaine-mn",
  "/service-areas/bloomington-mn-it-services-support": "/service-areas/bloomington-mn",
  "/service-areas/brooklyn-park-mn-it-services-support": "/service-areas/brooklyn-park-mn",
  "/service-areas/burnsville-mn-it-services-support": "/service-areas/burnsville-mn",
  "/service-areas/champlin-mn-it-services-support": "/service-areas/champlin-mn",
  "/service-areas/chanhassen-mn-it-services-support": "/service-areas/chanhassen-mn",
  "/service-areas/chaska-mn-it-services-support": "/service-areas/chaska-mn",
  "/service-areas/coon-rapids-mn-it-services-support": "/service-areas/coon-rapids-mn",
  "/service-areas/eagan-mn-it-services-support": "/service-areas/eagan-mn",
  "/service-areas/eden-prairie-mn-it-services-support": "/service-areas/eden-prairie-mn",
  "/service-areas/edina-mn-it-services-support": "/service-areas/edina-mn",
  "/service-areas/elk-river-mn-it-services-support": "/service-areas/elk-river-mn",
  "/service-areas/excelsior-mn-it-services-support": "/service-areas/excelsior-mn",
  "/service-areas/golden-valley-mn-it-services-support": "/service-areas/golden-valley-mn",
  "/service-areas/hopkins-mn-it-services-support": "/service-areas/hopkins-mn",
  "/service-areas/lakeville-mn-it-services-support": "/service-areas/lakeville-mn",
  "/service-areas/maple-grove-mn-it-services-support": "/service-areas/maple-grove-mn",
  "/service-areas/medina-mn-it-services-support": "/service-areas/medina-mn",
  "/service-areas/minneapolis-it-services-support": "/service-areas/minneapolis-mn",
  "/service-areas/minnetonka-it-services-support": "/service-areas/minnetonka-mn",
  "/service-areas/minnetrista-mn-it-services-support": "/service-areas/minnetrista-mn",
  "/service-areas/mound-mn-it-services-support": "/service-areas/mound-mn",
  "/service-areas/orono-mn-it-services-support": "/service-areas/orono-mn",
  "/service-areas/plymouth-mn-it-services-support": "/service-areas/plymouth-mn",
  "/service-areas/prior-lake-mn-it-services-support": "/service-areas/prior-lake-mn",
  "/service-areas/richfield-mn-it-services-support": "/service-areas/richfield-mn",
  "/service-areas/rogers-mn-it-services-support": "/service-areas/rogers-mn",
  "/service-areas/roseville-mn-it-services-support": "/service-areas/roseville-mn",
  "/service-areas/savage-mn-it-services-support": "/service-areas/savage-mn",
  "/service-areas/shakopee-mn-it-services-support": "/service-areas/shakopee-mn",
  "/service-areas/st-cloud-mn-it-services-support": "/service-areas/st-cloud-mn",
  "/service-areas/st-louis-park-it-services-support": "/service-areas/st-louis-park-mn",
  "/service-areas/st-paul-it-services-support": "/service-areas/st-paul-mn",
  "/service-areas/stillwater-mn-it-services-support": "/service-areas/stillwater-mn",
  "/service-areas/twin-cities-it-services-support": "/service-areas/twin-cities-mn",
  "/service-areas/vadnais-heights-mn-it-services-support": "/service-areas/vadnais-heights-mn",
  "/service-areas/victoria-mn-it-services-support": "/service-areas/victoria-mn",
  "/service-areas/waconia-mn-it-services-support": "/service-areas/waconia-mn",
  "/service-areas/wayzata-mn-it-services-support": "/service-areas/wayzata-mn",
  "/service-areas/white-bear-lake-mn-it-services-support": "/service-areas/white-bear-lake-mn",
  "/service-areas/woodbury-mn-it-services-support": "/service-areas/woodbury-mn",
  "/services/ai-for-business-minneapolis": "/ai-automation-consulting",
  "/services/minneapolis-it-consulting": "/services/it-consulting-vcio",
};
// END GENERATED SLUG SETS

const DYNAMIC_PREFIXES = ["/service-areas/", "/industries/", "/services/", "/resources/", "/answers/"];

// The slug set that owns a dynamic prefix, or null when the prefix is unknown.
function slugSetForPrefix(prefix) {
  if (prefix === "/service-areas/") return CITY_SLUGS;
  if (prefix === "/industries/") return INDUSTRY_SLUGS;
  if (prefix === "/services/") return SERVICE_SLUGS;
  if (prefix === "/resources/") return BLOG_SLUGS;
  if (prefix === "/answers/") return ANSWER_SLUGS;
  return null;
}

function isKnownRoute(pathname) {
  if (STATIC_ROUTES.has(pathname)) return true;
  if (pathname === "/") return true;
  for (const prefix of DYNAMIC_PREFIXES) {
    if (pathname.startsWith(prefix)) {
      const slug = pathname.slice(prefix.length);
      // Exactly one non-empty segment, no further slashes, and a slug the
      // repo actually has. Anything else is not a page.
      if (slug && !slug.includes("/")) {
        const set = slugSetForPrefix(prefix);
        if (set && set.has(slug)) return true;
      }
      return false;
    }
  }
  // Single-segment AI landing page.
  if (pathname.startsWith("/") && !pathname.slice(1).includes("/")) {
    return AI_SLUGS.has(pathname.slice(1));
  }
  return false;
}

// A real static file, identified by a known file extension at the end of
// the path. A bare dot inside a slug (for example a legacy period slug
// under /resources/) is not a static asset; those pass through the slug
// check above instead.
const STATIC_EXTENSIONS = new Set([
  "js", "css", "png", "jpg", "jpeg", "gif", "svg", "ico", "webp", "avif",
  "woff", "woff2", "ttf", "eot", "json", "xml", "txt", "pdf", "map", "html",
]);

function isStaticAsset(pathname) {
  const last = pathname.split("/").pop() || "";
  const dot = last.lastIndexOf(".");
  if (dot <= 0) return false;
  return STATIC_EXTENSIONS.has(last.slice(dot + 1).toLowerCase());
}

const NOT_FOUND_HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page Not Found | Veracity Technologies</title><meta name="robots" content="noindex"><style>body{margin:0;background:#0f1d32;color:#fff;font-family:system-ui,-apple-system,sans-serif}nav{background:rgba(0,59,113,.95);border-bottom:1px solid rgba(255,255,255,.1)}nav div{max-width:80rem;margin:0 auto;padding:0 1.5rem;height:4rem;display:flex;align-items:center;justify-content:space-between}a{color:#fff;text-decoration:none}main{min-height:70vh;display:flex;align-items:center;justify-content:center;padding:0 1.5rem;text-align:center}h1{font-size:1.5rem;margin:0 0 .75rem}.num{font-size:3.75rem;margin:0 0 1rem}p{color:#94a8be;font-size:.875rem;margin:0 0 2rem}.btn{display:inline-block;background:#fff;color:#1e6bb8;font-weight:600;padding:.75rem 1.5rem;border-radius:.125rem;margin:.25rem}.btn.alt{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.1)}footer{border-top:1px solid rgba(255,255,255,.1);padding:1.5rem;text-align:center;color:rgba(148,168,190,.6);font-size:.75rem}</style></head><body><nav><div><a href="/" style="font-weight:700;font-size:1.25rem">VERACITY<span style="color:#0077B3"> TECHNOLOGIES</span></a><a href="tel:9529417333" style="color:#94a8be;font-size:.875rem">(952) 941-7333</a></div></nav><main><div><p class="num">404</p><h1>Page Not Found</h1><p>This page doesn&rsquo;t exist or may have been moved. Let&rsquo;s get you back on track.</p><div><a class="btn" href="/">Back to Home</a><a class="btn alt" href="/service-areas">Service Areas</a><a class="btn alt" href="/resources">Resources</a></div></div></main><footer>Veracity Technologies. All rights reserved.</footer></body></html>`;

export default function middleware(request) {
  try {
    const url = new URL(request.url);
    let pathname = url.pathname;
    // Normalize a trailing slash (except the root) so /resources/ matches /resources.
    if (pathname.length > 1 && pathname.endsWith("/")) {
      pathname = pathname.slice(0, -1);
    }
    // Permanent redirects for legacy URLs, generated from vercel.json into
    // LEGACY_REDIRECTS above. Handling every alias here keeps canonical
    // behavior independent of platform redirect ordering.
    if (LEGACY_REDIRECTS[pathname]) {
      return Response.redirect(new URL(LEGACY_REDIRECTS[pathname], url.origin), 308);
    }
    // Let the API, static assets, and every known route continue to the app.
    if (pathname.startsWith("/api/")) return next();
    if (isStaticAsset(pathname)) return next();
    if (isKnownRoute(pathname)) return next();
    // Unknown path: genuine 404 with the not-found page.
    return new Response(NOT_FOUND_HTML, {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  } catch (e) {
    // Fail open: never break the site because of a middleware error.
    return next();
  }
}
