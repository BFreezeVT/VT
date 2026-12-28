import { useState } from "react";
import axios from "axios";
import { markAssessmentComplete } from "../lib/assessmentCompletion";
import { withHubSpotAttribution, identifyHubSpotLead } from "../lib/hubspot";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export function useLeadSubmit() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const [leadId, setLeadId] = useState(null);
  const [reportToken, setReportToken] = useState(null);

  const submitLead = async (data) => {
    setSubmitting(true);
    setError(false);
    try {
      const payload = withHubSpotAttribution(data);
      const res = await axios.post(`${API}/leads`, payload);
      identifyHubSpotLead(payload);
      setLeadId(res.data?.id || null);
      setReportToken(res.data?.report_token || null);
      setSubmitted(true);
      // A completed form fill counts as completing an assessment: the visitor
      // has now gone through the guided flow, so the Schedule CTA may appear.
      markAssessmentComplete();
      // GA4 conversion event - only fires on a confirmed successful save
      if (window.gtag) {
        window.gtag("event", "generate_lead", {
          event_category: "form_submission",
          event_label: data.source_page || "homepage",
          source_city: data.source_city || "",
          source_industry: data.source_industry || "",
        });
      }
    } catch (err) {
      console.error("Lead submission error:", err);
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return { submitted, submitting, error, leadId, reportToken, submitLead };
}

