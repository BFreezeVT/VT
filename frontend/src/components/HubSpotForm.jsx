import { useEffect, useRef, useState } from "react";

const HUBSPOT_PORTAL_ID = "51886993";
const HUBSPOT_SCRIPT_SRC = "https://js.hsforms.net/forms/embed/51886993.js";

/**
 * Renders a HubSpot form using the exact embed code supplied by the Veracity
 * team (portal 51886993, region na1). Do not replace this with a hand-rolled
 * HubSpot API integration; the plan is to use these embeds to replace the old
 * Keap forms. The script is loaded once per page load; HubSpot renders the
 * form into the .hs-form-frame div.
 */
export default function HubSpotForm({ formId, testId }) {
  const [scriptFailed, setScriptFailed] = useState(false);
  const [formLoaded, setFormLoaded] = useState(false);
  const frameRef = useRef(null);
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return undefined;
    const observer = new MutationObserver(() => {
      if (el.childNodes.length > 0) setFormLoaded(true);
    });
    observer.observe(el, { childList: true });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!document.querySelector(`script[src="${HUBSPOT_SCRIPT_SRC}"]`)) {
      const script = document.createElement("script");
      script.src = HUBSPOT_SCRIPT_SRC;
      script.defer = true;
      script.onerror = () => setScriptFailed(true);
      document.body.appendChild(script);
    }
    // When the script is already loaded (navigating between form pages),
    // HubSpot's embed observes DOM mutations and renders new frames.
  }, []);

  return (
    <div className="min-h-[320px]" data-testid={`${testId}-wrap`}>
      <div
        ref={frameRef}
        className="hs-form-frame"
        data-region="na1"
        data-form-id={formId}
        data-portal-id={HUBSPOT_PORTAL_ID}
        data-testid={testId}
      />
      {scriptFailed ? (
        <p className="text-[#33475e] text-sm text-center py-8">
          The form did not load. Call (952) 941-7333 and we will take it from there.
        </p>
      ) : !formLoaded ? (
        <p className="text-[#4a5e78] text-sm text-center py-4" aria-live="polite">
          Loading the form...
        </p>
      ) : null}
    </div>
  );
}
