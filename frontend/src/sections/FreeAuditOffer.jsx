import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { CheckCircle, ChevronRight, ChevronLeft, ClipboardCheck, Download, Mail, PiggyBank, ShieldAlert, Sprout } from "lucide-react";
import { useLeadSubmit } from "../hooks/useLeadSubmit";
import { markAssessmentComplete } from "../lib/assessmentCompletion";
import { ASSESSMENT_TRACKS, INTAKE_QUESTIONS, GAP_GUIDANCE, AREA_FIX_GUIDANCE, FTA_CHECKS, ASSESSMENT_SOURCES, getSeverityBand, estimateDowntimeExposure, estimateAutomationHours } from "../lib/assessmentTracks";
import { generateAssessmentPDF, getAssessmentPDFBase64 } from "../lib/generateAssessmentPDF";
import { emailReport } from "../lib/emailReport";

// Shared assessment engine for both doors: Business Technology Assessment
// and AI Readiness Assessment. Shared intake (industry, head count, role),
// then 10 scored questions per track.
//
// Trust-first flow (December 2026): the score and the single biggest gap
// appear immediately after the last question, before any form. The contact
// step only asks where to send the breakdown, phone is optional, the
// visitor picks how (or whether) we follow up, and skipping straight to
// the breakdown is always available. The online assessment is a snapshot
// from ten answers: quality enough to trust, honest about what it cannot
// see. Results rank gaps, echo the visitor own answers, give a first
// step, and name the unknowns only the in-depth assessment can verify in
// actual systems. Savings figures are labeled planning ranges anchored
// to cited sources, never promises. No pressure, no countdowns.
// Completing either assessment sets the flag that unlocks schedule buttons.
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");

function ScoreRing({ score, size = 160 }) {
  const s = getSeverityBand(score);
  const circumference = 2 * Math.PI * 44;
  return (
    <div className="text-center">
      <div className="relative mx-auto" style={{ width: size, height: size }}>
        <svg className="-rotate-90" width={size} height={size} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="none" />
          <circle cx="50" cy="50" r="44" stroke={s.color} strokeWidth="6" fill="none"
            strokeDasharray={`${(score / 100) * circumference} ${circumference}`}
            strokeLinecap="round" className="transition-all duration-1000" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="stat-number text-4xl text-white">{score}</span>
          <span className="text-[#c0cfe0] text-xs">of 100</span>
        </div>
      </div>
      <p className="text-sm font-semibold mt-2" style={{ color: s.color }}>{s.label}</p>
    </div>
  );
}

export default function FreeAuditOffer({ track = "technology" }) {
  const config = ASSESSMENT_TRACKS[track] || ASSESSMENT_TRACKS.technology;
  const otherTrack = track === "ai" ? ASSESSMENT_TRACKS.technology : ASSESSMENT_TRACKS.ai;
  const otherPath = track === "ai" ? "/business-technology-assessment#start" : "/ai-readiness-assessment#start";
  const { submitting, error, leadId, reportToken, submitLead } = useLeadSubmit();
  const [stage, setStage] = useState("intro"); // intro, intake, assess, preview, results
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [contactInfo, setContactInfo] = useState({ company: "", name: "", phone: "", email: "" });
  const [contactPreference, setContactPreference] = useState("email");
  const [weeklyTips, setWeeklyTips] = useState(false);
  const [emailingReport, setEmailingReport] = useState(false);
  const [reportEmailStatus, setReportEmailStatus] = useState(null);
  const [savingsInputs, setSavingsInputs] = useState({ hourlyCost: "", hoursPerYear: "", hoursPerWeek: "", hourlyRate: "" });

  useEffect(() => {
    if (stage === "preview" || stage === "results") markAssessmentComplete();
  }, [stage]);

  const questions = config.questions;
  const answeredScored = questions.filter((q) => answers[q.id] !== undefined).length;

  // Per-area scores: average the questions in each area. The overall score
  // weights every question equally, so areas with two questions are not
  // double counted or under counted.
  const areaScores = Object.values(
    questions.reduce((acc, q) => {
      const gap = answers[q.id]?.score ?? 10;
      if (!acc[q.area]) acc[q.area] = { area: q.area, total: 0, count: 0, worstAnswer: null, worstScore: -1 };
      acc[q.area].total += gap;
      acc[q.area].count += 1;
      if (gap > acc[q.area].worstScore) {
        acc[q.area].worstScore = gap;
        acc[q.area].worstAnswer = answers[q.id]?.text || null;
      }
      return acc;
    }, {})
  ).map((a) => ({
    area: a.area,
    score: Math.round(((a.count * 10 - a.total) / (a.count * 10)) * 100),
    guidance: GAP_GUIDANCE[a.area] || "",
    worstAnswer: a.worstAnswer,
  }));
  const totalGap = questions.reduce((sum, q) => sum + (answers[q.id]?.score ?? 10), 0);
  const overallScore = Math.round(((questions.length * 10 - totalGap) / (questions.length * 10)) * 100);
  const sortedAreas = [...areaScores].sort((a, b) => a.score - b.score);
  const topGaps = sortedAreas.slice(0, 3);
  const addressFirst = areaScores.filter((a) => a.score < 50).sort((a, b) => a.score - b.score);
  const riskList = (addressFirst.length ? addressFirst : topGaps).slice(0, 3);
  const strengths = areaScores.filter((a) => a.score >= 80).sort((a, b) => b.score - a.score);
  const exposure = track === "ai" ? estimateAutomationHours(savingsInputs) : estimateDowntimeExposure(savingsInputs);

  const interpretation =
    overallScore >= 80
      ? "This is a strong foundation. The value now is in keeping it that way and closing the few gaps below before they grow."
      : overallScore >= 50
        ? "The foundation is there, with a few gaps carrying most of the risk. Those gaps are specific, and they are fixable in a sensible order."
        : "A few gaps are carrying most of the risk here. That is actually good news: it means a short, ordered list of fixes changes the picture more than a big overhaul would.";

  const selectAnswer = (id, option) => {
    const value = typeof option === "string" ? { text: option } : option;
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const intakeDone = INTAKE_QUESTIONS.every((q) => answers[q.id] !== undefined);
  const currentQuestion = questions[step];

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = {
      company: fd.get("company") || "",
      name: fd.get("name"),
      phone: fd.get("phone") || "",
      email: fd.get("email"),
      role: answers.role?.text || "",
      source_page: config.sourcePage,
      source_industry: answers.industry?.text || "",
      situation: `Assessment score ${overallScore}/100. Biggest gap: ${topGaps[0].area} (${topGaps[0].score}/100).`,
      contact_preference: contactPreference,
      assessment_type: config.id,
      weekly_tips_opt_in: weeklyTips,
    };
    setContactInfo(data);
    await submitLead(data);
    setStage("results");
    if (window.gtag) window.gtag("event", "assessment_complete", {
      event_category: config.id,
      overall_score: overallScore,
    });
  };

  const buildPDFPayload = () => ({
    companyName: contactInfo.company,
    overallScore,
    scoreLabel: getSeverityBand(overallScore).label,
    subScores: areaScores.map(({ area, score }) => ({ label: area, score })),
    topGaps: topGaps.map((g) => { const f = AREA_FIX_GUIDANCE[g.area]; const checks = FTA_CHECKS[g.area] || []; return { label: g.area, score: g.score, desc: f ? `${f.risk} Start here: ${f.steps[0]} What an in-depth assessment would verify: ${checks.join(" ")}` : g.guidance, opportunity: g.guidance }; }),
    topOpportunities: topGaps.map((g) => ({ label: g.area, score: g.score, opportunity: g.guidance })),
    roi: null,
  });

  const handleDownloadReport = async () => {
    await generateAssessmentPDF(buildPDFPayload());
  };

  const handleEmailReport = async () => {
    setEmailingReport(true);
    setReportEmailStatus(null);
    try {
      const pdfBase64 = await getAssessmentPDFBase64(buildPDFPayload());
      await emailReport({
        leadId,
        reportToken,
        recipientEmail: contactInfo.email,
        recipientName: contactInfo.name,
        companyName: contactInfo.company,
        reportTitle: `${config.name} Results`,
        pdfBase64,
      });
      setReportEmailStatus("sent");
    } catch (err) {
      console.error("Failed to email assessment report:", err);
      setReportEmailStatus("error");
    } finally {
      setEmailingReport(false);
    }
  };

  const optionClass = (selected) =>
    `w-full text-left p-4 rounded-md border transition-all text-sm ${
      selected
        ? "border-[#0077B3] bg-[#0077B3]/10 text-white"
        : "border-white/10 bg-white/[0.02] text-[#c0cfe0] hover:border-[#0077B3]/50"
    }`;

  const preferenceOptions = [
    { value: "email", label: "Email me the breakdown. That is all." },
    { value: "call", label: "I am open to a short call about my results." },
    { value: "none", label: "No follow-up. I will reach out if I want to." },
  ];

  return (
    <section id="audit" data-testid="audit-section" aria-label={config.name} className="py-12 lg:py-16 bg-[#1c2f4a]">
      <div className="max-w-4xl mx-auto px-6">
        {stage === "intro" && (
          <div data-testid="assessment-intro" className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0077B3] mb-4">See Where You Stand</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-4" style={{ fontFamily: "Outfit" }}>
              {config.name}
            </h2>
            <p className="text-[#c0cfe0] text-base max-w-2xl mx-auto mb-8">{config.intro}</p>
            <Button
              data-testid="start-assessment-btn"
              onClick={() => setStage("intake")}
              className="bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-md font-bold text-base px-8 h-12"
            >
              Start Assessment <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
            <p className="text-[#c0cfe0]/60 text-xs mt-4">
              10 questions. Instant score before any form. A snapshot, not an audit. No sales pressure, and your results are yours either way. Prefer the other door?{" "}
              <Link to={otherPath} className="text-[#0077B3] hover:underline">{otherTrack.name}</Link>
            </p>
          </div>
        )}

        {stage === "intake" && (
          <div data-testid="assessment-intake">
            <div className="flex items-center gap-3 mb-2">
              <ClipboardCheck className="w-5 h-5 text-[#0077B3]" />
              <h3 className="text-white font-bold text-xl" style={{ fontFamily: "Outfit" }}>About your business</h3>
            </div>
            <p className="text-[#c0cfe0] text-sm mb-6">Three quick details so your results speak to your business, not a generic benchmark.</p>
            {INTAKE_QUESTIONS.map((q) => (
              <div key={q.id} className="mb-6">
                <p className="text-white font-medium text-base mb-3">{q.text}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, i) => (
                    <button key={opt} data-testid={`q-${q.id}-opt-${i}`} onClick={() => selectAnswer(q.id, opt)}
                      className={optionClass(answers[q.id]?.text === opt)}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between mt-8">
              <button onClick={() => setStage("intro")} className="flex items-center gap-1 text-[#c0cfe0] hover:text-white text-sm">
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <Button onClick={() => setStage("assess")} disabled={!intakeDone}
                className={`rounded-md font-semibold px-6 h-10 ${intakeDone ? "bg-[#0077B3] hover:bg-[#005f8f] text-white" : "bg-white/5 text-white/30 cursor-not-allowed"}`}>
                Next <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {stage === "assess" && currentQuestion && (
          <div data-testid="assessment-steps">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#c0cfe0] text-xs">{currentQuestion.area} - Question {step + 1} of {questions.length}</span>
                <span className="text-[#0077B3] text-xs font-semibold">{Math.round(((step + (answers[currentQuestion.id] !== undefined ? 1 : 0)) / questions.length) * 100)}%</span>
              </div>
              <div className="w-full bg-white/5 h-2 rounded-full">
                <div className="bg-[#0077B3] h-2 rounded-full transition-all duration-500" style={{ width: `${(answeredScored / questions.length) * 100}%` }} />
              </div>
            </div>
            <p className="text-white font-medium text-lg mb-2">{currentQuestion.text}</p>
            <p className="text-[#c0cfe0]/70 text-xs mb-4">Pick the closest match. "Unsure" is a useful answer. It points to where visibility is missing, and that is worth knowing.</p>
            <div className="space-y-2 mb-8">
              {currentQuestion.options.map((opt, i) => (
                <button key={opt.text} data-testid={`q-${currentQuestion.id}-opt-${i}`}
                  onClick={() => selectAnswer(currentQuestion.id, opt)}
                  className={optionClass(answers[currentQuestion.id]?.text === opt.text)}>
                  {opt.text}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <button onClick={() => (step > 0 ? setStep(step - 1) : setStage("intake"))}
                className="flex items-center gap-1 text-[#c0cfe0] hover:text-white text-sm">
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <Button
                onClick={() => (step < questions.length - 1 ? setStep(step + 1) : setStage("preview"))}
                disabled={answers[currentQuestion.id] === undefined}
                className={`rounded-md font-semibold px-6 h-10 ${answers[currentQuestion.id] !== undefined ? "bg-[#0077B3] hover:bg-[#005f8f] text-white" : "bg-white/5 text-white/30 cursor-not-allowed"}`}>
                {step < questions.length - 1 ? "Next" : "See My Score"} <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {stage === "preview" && (
          <div data-testid="assessment-preview" className="max-w-xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0077B3] mb-3">Your Score</p>
              <ScoreRing score={overallScore} />
              <p className="text-[#c0cfe0] text-sm leading-relaxed mt-5 max-w-md mx-auto">{interpretation}</p>
              <p className="text-white text-sm font-medium mt-4">
                Your biggest gap is {topGaps[0].area} at {topGaps[0].score}/100.
              </p>
              {topGaps[0].worstAnswer && (
                <p className="text-[#c0cfe0] text-sm mt-1">You told us: "{topGaps[0].worstAnswer}."</p>
              )}
              <p className="text-[#c0cfe0] text-xs mt-4">
                The breakdown ranks every area, names what is already working, and gives a concrete first step for each gap. It also names what ten answers cannot tell you. That part takes an in-depth look at your actual systems. Tell us where to send the breakdown, or skip and read it right here.
              </p>
            </div>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <Input name="name" placeholder="Your name" required className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
              <Input name="email" type="email" placeholder="Email for your breakdown" required className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input name="company" placeholder="Company (optional)" className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
                <Input name="phone" type="tel" placeholder="Phone (optional)" required={contactPreference === "call"} className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
              </div>
              <fieldset>
                <legend className="text-white text-sm font-medium mb-2">How should we follow up?</legend>
                <div className="space-y-2">
                  {preferenceOptions.map((opt) => (
                    <button type="button" key={opt.value} data-testid={`contact-preference-${opt.value}`}
                      onClick={() => setContactPreference(opt.value)}
                      className={optionClass(contactPreference === opt.value)}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  data-testid="weekly-tips-opt-in"
                  checked={weeklyTips}
                  onChange={(e) => setWeeklyTips(e.target.checked)}
                  className="mt-0.5 accent-[#0077B3]"
                />
                <span className="text-[#c0cfe0] text-sm">
                  Also send weekly cybersecurity tips written for Minnesota business owners. One email a week, unsubscribe anytime.
                </span>
              </label>
              <Button type="submit" disabled={submitting} className="w-full bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-md font-semibold h-12">
                {submitting ? "Saving..." : "Show My Full Breakdown"}
              </Button>
              <p className="text-center">
                <button type="button" data-testid="skip-contact-btn" onClick={() => setStage("results")}
                  className="text-[#c0cfe0] hover:text-white text-sm underline underline-offset-4">
                  Skip this and just show my breakdown
                </button>
              </p>
              <p className="text-[#c0cfe0]/50 text-xs text-center">No spam. No sales pressure. Your data stays private, and your score is yours either way.</p>
            </form>
          </div>
        )}

        {stage === "results" && (
          <div data-testid="assessment-results">
            <div className="text-center mb-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0077B3] mb-3">Your Results</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2" style={{ fontFamily: "Outfit" }}>
                {config.name} Score
              </h2>
              <p className="text-[#c0cfe0] text-sm">{contactInfo.company || "Your organization"}</p>
              {answers.team_size?.text && answers.industry?.text && (
                <p className="text-[#c0cfe0] text-sm mt-1">
                  For a {answers.team_size.text} person {answers.industry.text === "Other" ? "" : `${answers.industry.text} `}business, your biggest gap is {topGaps[0].area} at {topGaps[0].score}/100.
                </p>
              )}
              <p className="text-[#c0cfe0] text-sm leading-relaxed mt-4 max-w-xl mx-auto">{interpretation}</p>
            </div>

            {error && contactInfo.email && (
              <div data-testid="assessment-submit-error" className="max-w-xl mx-auto mb-8 text-center p-4 border border-[#ef4444]/30 bg-[#ef4444]/5 rounded-md">
                <p className="text-[#ef4444] text-sm font-medium">
                  We could not save your contact info automatically. Your results below are still valid, and the download works. Call (952) 941-7333 if you would like a copy sent.
                </p>
              </div>
            )}

            <div className="mb-10">
              <ScoreRing score={overallScore} />
            </div>

            {strengths.length > 0 && (
              <div className="mb-10 p-5 rounded-md bg-[#10b981]/5 border border-[#10b981]/25">
                <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2" style={{ fontFamily: "Outfit" }}>
                  <Sprout className="w-5 h-5 text-[#10b981]" /> What Is Already Working
                </h3>
                <p className="text-[#c0cfe0] text-sm leading-relaxed">
                  {strengths.map((s) => `${s.area} (${s.score}/100)`).join(", ")}. Whatever you are doing there, keep doing it. The gaps below are where attention pays off, not a verdict on the whole operation.
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12">
              {areaScores.map((item) => {
                const s = getSeverityBand(item.score);
                return (
                  <div key={item.area} className="bg-white/[0.03] rounded-md p-4 text-center" style={{ border: `1px solid ${s.color}55` }}>
                    <p className="stat-number text-2xl text-white">{item.score}</p>
                    <p className="text-[#c0cfe0] text-xs mt-1">{item.area}</p>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wide mt-1.5 px-2 py-0.5 rounded-full" style={{ color: s.color, background: `${s.color}1a` }}>{s.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mb-12">
              <h3 className="text-white font-bold text-lg mb-1 flex items-center gap-2" style={{ fontFamily: "Outfit" }}>
                <ShieldAlert className="w-5 h-5 text-[#dc2626]" /> {addressFirst.length ? "Address These First" : "Top Gaps To Close First"}
              </h3>
              <p className="text-[#c0cfe0] text-xs mb-4">Bands: 80 to 100 Strong, 50 to 79 Needs attention, below 50 Address first. In the order we would tackle them, with a first step you can take with or without us, and the unknowns an in-depth assessment would verify.</p>
              <div className="space-y-3">
                {riskList.map((gap, idx) => {
                  const f = AREA_FIX_GUIDANCE[gap.area];
                  const band = getSeverityBand(gap.score);
                  return (
                    <div key={gap.area} className="p-4 rounded-md bg-white/[0.03]" style={{ border: `1px solid ${band.color}44` }}>
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-white text-sm font-medium">{idx + 1}. {gap.area}</p>
                        <span className="text-xs font-bold" style={{ color: band.color }}>{gap.score}/100 {band.label}</span>
                      </div>
                      {gap.worstAnswer && (
                        <p className="text-[#c0cfe0] text-xs leading-relaxed mb-2">You told us: "{gap.worstAnswer}."</p>
                      )}
                      <p className="text-[#c0cfe0] text-xs leading-relaxed mb-2">{f ? f.risk : gap.guidance}</p>
                      {f && (
                        <>
                          <p className="text-white text-xs font-semibold mb-1">Start here: <span className="font-normal text-[#c0cfe0]">{f.steps[0]}</span></p>
                          {(FTA_CHECKS[gap.area] || []).length > 0 && (
                            <>
                              <p className="text-white text-xs font-semibold mb-1 mt-2">What this snapshot cannot tell you:</p>
                              <ul className="list-disc list-inside text-[#c0cfe0] text-xs leading-relaxed mb-2">
                                {FTA_CHECKS[gap.area].map((check) => <li key={check}>{check}</li>)}
                              </ul>
                            </>
                          )}
                          <p className="text-xs text-[#c0cfe0]">
                            If you want a hand with this one: <Link to={f.servicePath} className="text-[#0077B3] font-semibold hover:underline">{f.serviceName}</Link>
                          </p>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mb-12 p-5 rounded-md bg-[#dc2626]/5 border border-[#dc2626]/25">
              <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2" style={{ fontFamily: "Outfit" }}>
                <ShieldAlert className="w-5 h-5 text-[#dc2626]" /> The Part No Calculator Captures
              </h3>
              <p className="text-[#c0cfe0] text-sm leading-relaxed mb-2">
                Cyber risk is not an enterprise problem that skips small business. Verizon found credential abuse was the leading way attackers got in, at 22 percent of breaches, and ransomware was present in 88 percent of breaches at small and medium-sized businesses.
              </p>
              <p className="text-[#c0cfe0] text-sm leading-relaxed mb-2">
                Insurance may help repay covered money after an incident. It cannot un-steal credentials, restore client trust, or give back the weeks spent recovering. The full projected loss from one bad day is incalculable, which is why the work that matters happens before it. Protecting small and mid-sized businesses from exactly this is why Veracity exists.
              </p>
              <p className="text-[#c0cfe0]/70 text-xs leading-relaxed">
                Source: <a href={ASSESSMENT_SOURCES.credentials.url} target="_blank" rel="noopener noreferrer" className="text-[#0077B3] hover:underline">{ASSESSMENT_SOURCES.credentials.label}</a>. {ASSESSMENT_SOURCES.credentials.note}
              </p>
            </div>

            <div className="mb-12 p-5 rounded-md bg-[#0077B3]/5 border border-[#0077B3]/20">
              <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2" style={{ fontFamily: "Outfit" }}>
                <PiggyBank className="w-5 h-5 text-[#0077B3]" /> What Stronger Could Be Worth, As A Range
              </h3>
              {exposure ? (
                track === "ai" ? (
                  <>
                    <p className="text-white text-2xl font-extrabold mb-1">{money(exposure.scenarioLow)} to {money(exposure.scenarioHigh)} <span className="text-sm font-medium text-[#c0cfe0]">a year in repetitive work that automation could potentially return, {exposure.scenarioLowHours.toLocaleString("en-US")} to {exposure.scenarioHighHours.toLocaleString("en-US")} hours</span></p>
                    <p className="text-[#c0cfe0] text-xs leading-relaxed">Math: {savingsInputs.hoursPerWeek} manual hours per week across 52 weeks at {money(Number(savingsInputs.hourlyRate))} per hour is {exposure.annualHours.toLocaleString("en-US")} hours, about {money(exposure.annualCost)}. The range models {exposure.scenarioLowPct} to {exposure.scenarioHighPct} percent of that. {exposure.assumptions}</p>
                    <p className="text-[#c0cfe0]/70 text-xs leading-relaxed mt-2">Source: <a href={exposure.source.url} target="_blank" rel="noopener noreferrer" className="text-[#0077B3] hover:underline">{exposure.source.label}</a>. {exposure.source.note}</p>
                  </>
                ) : (
                  <>
                    <p className="text-white text-2xl font-extrabold mb-1">{money(exposure.scenarioLow)} to {money(exposure.scenarioHigh)} <span className="text-sm font-medium text-[#c0cfe0]">a year of downtime exposure that stronger continuity and security could potentially avoid</span></p>
                    <p className="text-[#c0cfe0] text-xs leading-relaxed">Math: {savingsInputs.hoursPerYear} downtime hours per year at {money(Number(savingsInputs.hourlyCost))} per hour is {money(exposure.annualExposure)} of exposure. The range models {exposure.scenarioLowPct} to {exposure.scenarioHighPct} percent of that. {exposure.assumptions}</p>
                    <p className="text-[#c0cfe0]/70 text-xs leading-relaxed mt-2">Source: <a href={exposure.source.url} target="_blank" rel="noopener noreferrer" className="text-[#0077B3] hover:underline">{exposure.source.label}</a>. {exposure.source.note}</p>
                  </>
                )
              ) : (
                <p className="text-[#c0cfe0] text-xs leading-relaxed mb-3">
                  {track === "ai"
                    ? "Curious what repetitive work adds up to? Add hours per week and a loaded hourly rate. We will show a sourced planning range, labeled as an estimate, with the assumptions in plain sight."
                    : "Curious what downtime adds up to? Add what one hour costs and roughly how many hours a year it happens. We will show a sourced planning range, labeled as an estimate, with the assumptions in plain sight."}
                </p>
              )}
              <div className="grid grid-cols-2 gap-3 mt-3">
                {track === "ai" ? (
                  <>
                    <Input type="number" min="0" placeholder="Manual hours/week" value={savingsInputs.hoursPerWeek} onChange={(e) => setSavingsInputs((v) => ({ ...v, hoursPerWeek: e.target.value }))} className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
                    <Input type="number" min="0" placeholder="Loaded $/hour" value={savingsInputs.hourlyRate} onChange={(e) => setSavingsInputs((v) => ({ ...v, hourlyRate: e.target.value }))} className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
                  </>
                ) : (
                  <>
                    <Input type="number" min="0" placeholder="Downtime $/hour" value={savingsInputs.hourlyCost} onChange={(e) => setSavingsInputs((v) => ({ ...v, hourlyCost: e.target.value }))} className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
                    <Input type="number" min="0" placeholder="Downtime hrs/year" value={savingsInputs.hoursPerYear} onChange={(e) => setSavingsInputs((v) => ({ ...v, hoursPerYear: e.target.value }))} className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
                  </>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg p-8 text-center mb-12">
              <CheckCircle className="w-10 h-10 text-[#0077B3] mx-auto mb-4" />
              <h3 className="text-[#003B71] font-bold text-xl mb-2" style={{ fontFamily: "Outfit" }}>
                Wish to learn more? Book a discovery call.
              </h3>
              <p className="text-[#4a5e78] text-sm mb-4 max-w-md mx-auto">
                This score is the snapshot. The in-depth assessment is where we verify the unknowns above in your actual systems, starting with {topGaps[0].area}, confirm whether the range holds, and put the fixes in a sensible order. We will tell you plainly what can wait.
              </p>
              <p className="text-[#4a5e78] text-xs mb-6">No pitch deck. No obligation. Your results are yours either way.</p>
              <Link to="/discovery-call">
                <Button className="bg-[#003B71] hover:bg-[#002a52] text-white rounded-md font-semibold px-8 h-12">
                  Book a Discovery Call
                </Button>
              </Link>
              <p className="text-[#4a5e78] text-xs mt-3">
                Prefer to talk it through first? Call (952) 941-7333.
              </p>
            </div>

            <div className="text-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button data-testid="download-report-btn" onClick={handleDownloadReport} className="bg-white/5 border border-[#0077B3]/30 hover:bg-[#0077B3]/10 text-white rounded-md font-semibold text-sm px-6 h-11">
                  <Download className="w-4 h-4 mr-2" /> Download Results Report
                </Button>
                {contactInfo.email && (
                  <Button data-testid="email-report-btn" onClick={handleEmailReport} disabled={emailingReport} variant="ghost" className="text-[#94a8be] hover:text-white text-sm h-11 px-4">
                    <Mail className="w-4 h-4 mr-2" /> {emailingReport ? "Sending..." : "Email Me This Report"}
                  </Button>
                )}
              </div>
              {reportEmailStatus === "sent" && (
                <p data-testid="email-report-success" className="text-[#10b981] text-sm mt-3">Sent. Check your inbox at {contactInfo.email}.</p>
              )}
              {reportEmailStatus === "error" && (
                <p data-testid="email-report-error" className="text-[#ef4444] text-sm mt-3">Could not send that email. Please use the Download button instead.</p>
              )}
              <p className="text-[#c0cfe0] text-xs mt-6">
                Curious about the other side? Try the <Link to={otherPath} className="text-[#0077B3] hover:underline">{otherTrack.name}</Link>.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
