import { useState, useEffect } from "react";

// Tracks whether the visitor has completed an assessment or submitted a form.
// The "Schedule a Business Technology Assessment" CTA is only shown once this
// flag is set, so visitors are guided through an assessment first instead of
// being pushed to book a call upfront. Stored in localStorage so it persists
// across pages and visits. A window event notifies components when it changes.

const STORAGE_KEY = "vt_assessment_completed";
const EVENT_NAME = "vt:assessment-completed";

export function markAssessmentComplete() {
  try {
    localStorage.setItem(STORAGE_KEY, "true");
  } catch (e) {
    // storage unavailable (private mode); fall through to the in-memory event
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
}

export function hasCompletedAssessment() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch (e) {
    return false;
  }
}

export function onAssessmentCompletionChange(callback) {
  const handler = () => callback();
  window.addEventListener(EVENT_NAME, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT_NAME, handler);
    window.removeEventListener("storage", handler);
  };
}

// React hook version of the same check, for components that hide a
// schedule or book-a-call button until the visitor has completed an
// assessment or submitted a form. Same flag, same pattern as
// ScheduleAssessmentCTA.
export function useAssessmentCompleted() {
  const [completed, setCompleted] = useState(() => hasCompletedAssessment());

  useEffect(() => {
    setCompleted(hasCompletedAssessment());
    return onAssessmentCompletionChange(() => setCompleted(hasCompletedAssessment()));
  }, []);

  return completed;
}
