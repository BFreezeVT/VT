import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { CheckCircle, ChevronRight, ChevronLeft, ClipboardCheck, Brain, AlertTriangle, Download, Mail, PiggyBank, ShieldAlert } from "lucide-react";
import { useLeadSubmit } from "../hooks/useLeadSubmit";
import { markAssessmentComplete } from "../lib/assessmentCompletion";
import { ASSESSMENT_TRACKS, INTAKE_QUESTIONS, GAP_GUIDANCE, AREA_FIX_GUIDANCE, getSeverityBand, estimateDowntimeSavings, estimateAutomationSavings } from "../lib/assessmentTracks";
import { generateAssessmentPDF, getAssessmentPDFBase64 } from "../lib/generateAssessmentPDF";
import { emailReport } from "../lib/emailReport";

// Shared assessment engine for both doors: Business Technology Assessment
// and AI Readiness Assessment. Shared intake (industry, head count, role),
// then 10 scored questions per track. Results show on screen immediately
// after email submission, with an unchecked weekly-tips opt-in. Completing
// either assessment sets the completion flag that unlocks schedule buttons.
function getScoreLabel(pct) {
  return getSeverityBand(pct);
}

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");

function ScoreRing({ score, size = 160 }) {
  const s = getScoreLabel(score);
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
  const otherPath = track === "ai" ? "/business-technology-assessment" : "/ai-readiness-assessment";
  const { submitting, error, leadId, reportToken, submitLead } = useLeadSubmit();
  const [stage, setStage] = useState("intro"); // intro, intake, assess, contact, results
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [contactInfo, setContactInfo] = useState({ company: "", name: "", phone: "", email: "" });
  const [weeklyTips, setWeeklyTips] = useState(false);
  const [emailingReport, setEmailingReport] = useState(false);
  const [reportEmailStatus, setReportEmailStatus] = useState(null);
  const [savingsInputs, setSavingsInputs] = useState({ hourlyCost: "", hoursPerYear: "", hoursPerWeek: "", hourlyRate: "" });

  useEffect(() => {
    if (stage === "results") markAssessmentComplete();
  }, [stage]);

  const questions = config.questions;
  const answeredScored = questions.filter((q) => answers[q.id] !== undefined).length;

  // Per-area scores: average the questions in each area.
  const areaScores = Object.values(
    questions.reduce((acc, q) => {
      const gap = answers[q.id]?.score ?? 10;
      if (!acc[q.area]) acc[q.area] = { area: q.area, total: 0, count: 0 };
      acc[q.area].total += gap;
      acc[q.area].count += 1;
      return acc;
    }, {})
  ).map((a) => ({
    area: a.area,
    score: Math.round(((a.count * 10 - a.total) / (a.count * 10)) * 100),
    guidance: GAP_GUIDANCE[a.area] || "",
  }));
  const overallScore = Math.round(areaScores.reduce((sum, a) => sum + a.score, 0) / areaScores.length);
  const topGaps = [...areaScores].sort((a, b) => a.score - b.score).slice(0, 3);
  const seriousRisks = areaScores.filter((a) => a.score < 50).sort((a, b) => a.score - b.score);
  const riskList = (seriousRisks.length ? seriousRisks : topGaps).slice(0, 4);
  const savings = track === "ai" ? estimateAutomationSavings(savingsInputs) : estimateDowntimeSavings(savingsInputs);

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
      company: fd.get("company"),
      name: fd.get("name"),
      phone: fd.get("phone"),
      email: fd.get("email"),
      role: answers.role?.text || "",
      source_page: config.sourcePage,
      source_industry: answers.industry?.text || "",
      situation: fd.get("situation") || "",
      contact_preference: fd.get("contact_preference") || "email",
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
    scoreLabel: getScoreLabel(overallScore).label,
    subScores: areaScores.map(({ area, score }) => ({ label: area, score })),
    topGaps: topGaps.map((g) => { const f = AREA_FIX_GUIDANCE[g.area]; return { label: g.area, score: g.score, desc: f ? `${f.risk} Fix path: ${f.steps.join(" ")} Veracity service: ${f.serviceName}.` : g.guidance, opportunity: g.guidance }; }),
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

  return (
    <section id="audit" data-testid="audit-section" aria-label={config.name} className="py-12 lg:py-16 bg-[#1c2f4a]">
      <div className="max-w-4xl mx-auto px-6">
        {stage === "intro" && (
          <div data-testid="assessment-intro" className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0077B3] mb-4">Free Assessment</p>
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
              10 questions, about 3 minutes. No sales pressure. Prefer the other door?{" "}
              <Link to={otherPath} className="text-[#0077B3] hover:underline">{otherTrack.name}</Link>
            </p>
          </div>
        )}

        {stage === "intake" && (
          <div data-testid="assessment-intake">
            <div className="flex items-center gap-3 mb-6">
              <ClipboardCheck className="w-5 h-5 text-[#0077B3]" />
              <h3 className="text-white font-bold text-xl" style={{ fontFamily: "Outfit" }}>About your business</h3>
            </div>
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
                <span className="text-[#0077B3] text-xs font-semibold">{Math.round((answeredScored / questions.length) * 100)}%</span>
              </div>
              <div className="w-full bg-white/5 h-2 rounded-full">
                <div className="bg-[#0077B3] h-2 rounded-full transition-all duration-500" style={{ width: `${(answeredScored / questions.length) * 100}%` }} />
              </div>
            </div>
            <p className="text-white font-medium text-lg mb-4">{currentQuestion.text}</p>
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
                onClick={() => (step < questions.length - 1 ? setStep(step + 1) : setStage("contact"))}
                disabled={answers[currentQuestion.id] === undefined}
                className={`rounded-md font-semibold px-6 h-10 ${answers[currentQuestion.id] !== undefined ? "bg-[#0077B3] hover:bg-[#005f8f] text-white" : "bg-white/5 text-white/30 cursor-not-allowed"}`}>
                {step < questions.length - 1 ? "Next" : "See Results"} <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {stage === "contact" && (
          <div data-testid="assessment-contact" className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-white font-bold text-2xl mb-2" style={{ fontFamily: "Outfit" }}>Your results are ready.</h3>
              <p className="text-[#c0cfe0] text-sm">
                Results appear on screen immediately after submission. A copy is emailed for your records. No sales call is required to see your score.
              </p>
            </div>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <Input name="company" placeholder="Company name" required className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
              <Input name="name" placeholder="Your name" required className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
              <Input name="phone" type="tel" placeholder="Phone" required className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
              <Input name="email" type="email" placeholder="Email" required className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
              {track === "ai" ? (
                <div className="grid grid-cols-2 gap-3">
                  <Input name="manual_hours" type="number" min="0" placeholder="Manual hours/week (optional)" value={savingsInputs.hoursPerWeek} onChange={(e) => setSavingsInputs((v) => ({ ...v, hoursPerWeek: e.target.value }))} className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
                  <Input name="hourly_rate" type="number" min="0" placeholder="Loaded $/hour (optional)" value={savingsInputs.hourlyRate} onChange={(e) => setSavingsInputs((v) => ({ ...v, hourlyRate: e.target.value }))} className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Input name="downtime_cost" type="number" min="0" placeholder="Downtime $/hour (optional)" value={savingsInputs.hourlyCost} onChange={(e) => setSavingsInputs((v) => ({ ...v, hourlyCost: e.target.value }))} className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
                  <Input name="downtime_hours" type="number" min="0" placeholder="Downtime hrs/year (optional)" value={savingsInputs.hoursPerYear} onChange={(e) => setSavingsInputs((v) => ({ ...v, hoursPerYear: e.target.value }))} className="bg-white/5 border-white/10 text-white placeholder:text-[#c0cfe0]/40 rounded-md h-11" />
                </div>
              )}
              <p className="text-[#c0cfe0]/50 text-xs">Optional numbers power a savings estimate on your results. Leave blank and results still show.</p>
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
                {submitting ? "Saving..." : "Show My Results"}
              </Button>
              <p className="text-[#c0cfe0]/50 text-xs text-center">No spam. No sales pressure. Your data stays private.</p>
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
            </div>

            {error && (
              <div data-testid="assessment-submit-error" className="max-w-xl mx-auto mb-8 text-center p-4 border border-[#ef4444]/30 bg-[#ef4444]/5 rounded-md">
                <p className="text-[#ef4444] text-sm font-medium">
                  We could not save your contact info automatically. Your results below are still valid. Call (952) 941-7333 if you would like a copy sent.
                </p>
              </div>
            )}

            <div className="mb-10">
              <ScoreRing score={overallScore} />
            </div>

            <div className="text-center mb-10">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button data-testid="download-report-btn" onClick={handleDownloadReport} className="bg-white/5 border border-[#0077B3]/30 hover:bg-[#0077B3]/10 text-white rounded-md font-semibold text-sm px-6 h-11">
                  <Download className="w-4 h-4 mr-2" /> Download Results Report
                </Button>
                <Button data-testid="email-report-btn" onClick={handleEmailReport} disabled={emailingReport} variant="ghost" className="text-[#94a8be] hover:text-white text-sm h-11 px-4">
                  <Mail className="w-4 h-4 mr-2" /> {emailingReport ? "Sending..." : "Email Me This Report"}
                </Button>
              </div>
              {reportEmailStatus === "sent" && (
                <p data-testid="email-report-success" className="text-[#10b981] text-sm mt-3">Sent. Check your inbox at {contactInfo.email}.</p>
              )}
              {reportEmailStatus === "error" && (
                <p data-testid="email-report-error" className="text-[#ef4444] text-sm mt-3">Could not send that email. Please use the Download button instead.</p>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12">
              {areaScores.map((item) => {
                const s = getScoreLabel(item.score);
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
                <ShieldAlert className="w-5 h-5 text-[#ef4444]" /> {seriousRisks.length ? "Serious Risks To Fix First" : "Top Gaps To Close First"}
              </h3>
              <p className="text-[#c0cfe0] text-xs mb-4">Bands: 80 to 100 Strong, 50 to 79 Watch, below 50 Serious risk. Guidance first, with the Veracity service that maps to each fix.</p>
              <div className="space-y-3">
                {riskList.map((gap) => {
                  const f = AREA_FIX_GUIDANCE[gap.area];
                  const band = getScoreLabel(gap.score);
                  return (
                    <div key={gap.area} className="p-4 rounded-md bg-white/[0.03]" style={{ border: `1px solid ${band.color}44` }}>
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-white text-sm font-medium">{gap.area}</p>
                        <span className="text-xs font-bold" style={{ color: band.color }}>{gap.score}/100 {band.label}</span>
                      </div>
                      <p className="text-[#c0cfe0] text-xs leading-relaxed mb-2">{f ? f.risk : gap.guidance}</p>
                      {f && (
                        <>
                          <p className="text-white text-xs font-semibold mb-1">How to navigate the fix:</p>
                          <ul className="list-disc list-inside text-[#c0cfe0] text-xs leading-relaxed mb-2">
                            {f.steps.map((step) => <li key={step}>{step}</li>)}
                          </ul>
                          <p className="text-xs text-[#c0cfe0]">
                            Veracity path: <Link to={f.servicePath} className="text-[#0077B3] font-semibold hover:underline">{f.serviceName}</Link>
                          </p>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mb-12 p-5 rounded-md bg-[#0077B3]/5 border border-[#0077B3]/20">
              <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2" style={{ fontFamily: "Outfit" }}>
                <PiggyBank className="w-5 h-5 text-[#0077B3]" /> Potential Cost Savings From Fixing This
              </h3>
              {savings ? (
                <>
                  <p className="text-white text-2xl font-extrabold mb-1">{money(savings.low)} to {money(savings.high)} <span className="text-sm font-medium text-[#c0cfe0]">per year, estimated</span></p>
                  {track === "ai" ? (
                    <p className="text-[#c0cfe0] text-xs leading-relaxed">Math: {savingsInputs.hoursPerWeek} manual hours per week is {savings.annualHours.toLocaleString("en-US")} hours per year at {money(Number(savingsInputs.hourlyRate))} per hour. {savings.assumptions}</p>
                  ) : (
                    <p className="text-[#c0cfe0] text-xs leading-relaxed">Math: {savingsInputs.hoursPerYear} downtime hours per year at {money(Number(savingsInputs.hourlyCost))} per hour is {money(savings.annualExposure)} of annual exposure. {savings.assumptions}</p>
                  )}
                </>
              ) : (
                <p className="text-[#c0cfe0] text-xs leading-relaxed mb-3">
                  {track === "ai"
                    ? "Add two numbers to estimate automation savings: hours per week spent on repetitive manual work, and a loaded hourly rate. No numbers, no invented claim."
                    : "Add two numbers to estimate downtime savings: what one hour of downtime costs, and roughly how many downtime hours happen in a year. No numbers, no invented claim."}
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

            {!weeklyTips && (
              <div className="text-center mb-8 p-4 border border-[#0077B3]/20 bg-[#0077B3]/5 rounded-md">
                <p className="text-[#c0cfe0] text-sm">
                  Want the weekly version of this? One tip, every Monday.{" "}
                  <button
                    data-testid="weekly-tips-reminder"
                    className="text-[#0077B3] font-semibold hover:underline"
                    onClick={async () => { setWeeklyTips(true); await submitLead({ ...contactInfo, source_page: "weekly-cybersecurity-tips", weekly_tips_opt_in: true }); }}
                  >
                    Count me in
                  </button>
                </p>
                {weeklyTips && <p className="text-[#10b981] text-xs mt-2">You are in. First tip arrives Monday.</p>}
              </div>
            )}

            <div className="bg-white rounded-lg p-8 text-center">
              <CheckCircle className="w-10 h-10 text-[#0077B3] mx-auto mb-4" />
              <h3 className="text-[#003B71] font-bold text-xl mb-2" style={{ fontFamily: "Outfit" }}>
                Wish to learn more? Book a discovery call.
              </h3>
              <p className="text-[#4a5e78] text-sm mb-6 max-w-md mx-auto">
                A short conversation about your results and the highest-impact next steps. No obligation, and your score is yours either way.
              </p>
              <Link to="/discovery-call">
                <Button className="bg-[#003B71] hover:bg-[#002a52] text-white rounded-md font-semibold px-8 h-12">
                  Book a Discovery Call
                </Button>
              </Link>
              <p className="text-[#4a5e78] text-xs mt-3">
                Or try the <Link to={otherPath} className="text-[#0077B3] hover:underline">{otherTrack.name}</Link>. Questions? Call (952) 941-7333.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
