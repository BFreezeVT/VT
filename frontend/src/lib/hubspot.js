// HubSpot codes supplied by Blake on 2026-11-24. Public embed identifiers,
// not secrets. Blake directed implementation on 2026-12-27, overriding the
// earlier hold until HubSpot was fully complete.
export const HUBSPOT_PORTAL_ID = "51886993";
export const HUBSPOT_REGION = "na1";
export const HUBSPOT_TRACKING_SRC = "//js.hs-scripts.com/51886993.js";
export const HUBSPOT_FORM_SCRIPT_SRC = "https://js.hsforms.net/forms/embed/51886993.js";
export const HUBSPOT_CONTACT_FORM_ID = "bf8e1dfe-fdde-49cf-a04f-04eba9e63e92";
export const HUBSPOT_DISCOVERY_FORM_ID = "8ec4ccdb-2282-4bde-a039-5fac32ca2ef7";

function readCookie(name) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

// Attribution captured with every backend lead so assessment and offer leads
// can be matched to the HubSpot visitor timeline (hubspotutk) and campaign.
export function getHubSpotAttribution() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    hubspot_utk: readCookie("hubspotutk"),
    page_uri: window.location.href,
    page_name: document.title,
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_term: params.get("utm_term") || "",
    utm_content: params.get("utm_content") || "",
  };
}

export function withHubSpotAttribution(data) {
  return { ...data, ...getHubSpotAttribution() };
}

// Associate the tracked visitor with the lead identity after a successful
// submission. Skipped when the visitor chose no follow-up, so the trust-first
// assessment promise is honored. This does not submit to a HubSpot form:
// no assessment form ID was supplied, and assessment leads must not be
// mislabeled as Contact or Discovery submissions.
export function identifyHubSpotLead(data) {
  if (typeof window === "undefined" || !data?.email) return;
  if (data.contact_preference === "none") return;
  const nameParts = String(data.name || "").trim().split(/\s+/).filter(Boolean);
  window._hsq = window._hsq || [];
  window._hsq.push(["identify", {
    email: data.email,
    firstname: nameParts[0] || "",
    lastname: nameParts.slice(1).join(" "),
    company: data.company || "",
    phone: data.phone || "",
  }]);
  window._hsq.push(["trackPageView"]);
}

export function trackHubSpotPageView(path) {
  if (typeof window === "undefined") return;
  window._hsq = window._hsq || [];
  window._hsq.push(["setPath", path]);
  window._hsq.push(["trackPageView"]);
}
