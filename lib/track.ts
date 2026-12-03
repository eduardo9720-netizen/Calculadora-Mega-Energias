// Fires the "lead" conversion in Meta Pixel and Google (GA4 / Google Ads).
// Each call is a no-op when its tag is not configured or blocked.

type Fbq = (...args: unknown[]) => void;
type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
    gtag?: Gtag;
  }
}

export function newEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function trackLead(eventId: string, params: { mode: string; intake: string }) {
  if (typeof window === "undefined") return;
  try {
    // eventID lets a future server side Conversions API call deduplicate.
    window.fbq?.(
      "track",
      "Lead",
      { content_name: "calculadora", content_category: params.mode },
      { eventID: eventId }
    );
  } catch {}
  try {
    window.gtag?.("event", "generate_lead", {
      form_name: "calculadora",
      system_type: params.mode,
      intake: params.intake,
      event_id: eventId,
    });
    const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
    const adsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;
    if (adsId && adsLabel) {
      window.gtag?.("event", "conversion", {
        send_to: `${adsId}/${adsLabel}`,
        transaction_id: eventId,
      });
    }
  } catch {}
}
