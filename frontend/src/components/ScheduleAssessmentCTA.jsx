import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck } from "lucide-react";
import { hasCompletedAssessment, onAssessmentCompletionChange } from "../lib/assessmentCompletion";

// The "Schedule a Business Technology Assessment" call to action. It only
// renders after the visitor has completed an assessment or submitted a form,
// so nobody is pushed to book a call before they know what it is about.
// Before completion this renders nothing.
export default function ScheduleAssessmentCTA({ className = "" }) {
  const [completed, setCompleted] = useState(() => hasCompletedAssessment());

  useEffect(() => {
    setCompleted(hasCompletedAssessment());
    return onAssessmentCompletionChange(() => setCompleted(hasCompletedAssessment()));
  }, []);

  if (!completed) return null;

  return (
    <Link
      to="/discovery-call"
      data-testid="schedule-assessment-cta"
      className={`inline-flex items-center justify-center gap-2 bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-md font-semibold px-8 h-12 transition-colors ${className}`}
    >
      <CalendarCheck className="w-4 h-4" />
      Schedule a Business Technology Assessment
    </Link>
  );
}
