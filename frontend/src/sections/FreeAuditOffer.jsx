import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { CheckCircle, ChevronRight, ChevronLeft, ClipboardCheck, Brain, AlertTriangle, Download, Mail } from "lucide-react";
import { useLeadSubmit } from "../hooks/useLeadSubmit";
import { markAssessmentComplete } from "../lib/assessmentCompletion";
import { ASSESSMENT_TRACKS, INTAKE_QUESTIONS, GAP_GUIDANCE } from "../lib/assessmentTracks";
import { generateAssessmentPDF, getAssessmentPDFBase64 } from "../lib/generateAssessmentPDF";
import { emailReport } from "../lib/emailReport";

// Shared assessment engine for both doors: Business Technology Assessment
// and AI Readiness Assessment. Shared intake (industry, head count, role),
// then 10 scored questions per track. Results show on screen immediately
// after email submission, with an unchecked weekly-tips opt-in. Completing
// either assessment sets the completion flag that unlocks schedule buttons.
function getScoreLabel(pct) {
  if (pct >= 80) return { label: "Strong", color: "#10b981" };
  if (pct >= 50) return { label: "Developing", color: "#eab308" };
  return { label: "Needs Attention", color: "#ef4444" };
}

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
    topGaps: topGaps.map((g) => ({ label: g.area, score: g.score, desc: g.guidance, opportunity: g.guidance })),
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
                  <div key={item.area} className="bg-white/[0.03] border border-white/10 rounded-md p-4 text-center">
                    <p className="stat-number text-2xl text-white">{item.score}</p>
                    <p className="text-[#c0cfe0] text-xs mt-1">{item.area}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: s.color }}>{s.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="mb-12">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2" style={{ fontFamily: "Outfit" }}>
                <AlertTriangle className="w-5 h-5 text-[#ef4444]" /> Top Gaps To Close First
              </h3>
              <div className="space-y-3">
                {topGaps.map((gap) => (
                  <div key={gap.area} className="p-4 rounded-md bg-[#ef4444]/5 border border-[#ef4444]/10">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-white text-sm font-medium">{gap.area}</p>
                      <span className="text-xs font-semibold" style={{ color: getScoreLabel(gap.score).color }}>{gap.score}/100</span>
                    </div>
                    <p className="text-[#c0cfe0] text-xs leading-relaxed">{gap.guidance}</p>
                  </div>
                ))}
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
