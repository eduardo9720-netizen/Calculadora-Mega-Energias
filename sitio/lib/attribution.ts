// Remembers where a visitor came from (UTMs, ad click ids, referrer, landing
// page) so the lead form can send it along with the contact. Runs only in the
// browser. A visit that carries campaign data replaces what was stored; a
// plain visit keeps the earlier campaign so a lead who clicks an ad today and
// comes back directly tomorrow is still credited to the ad.

export const ATTRIBUTION_FIELDS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
  "referrer",
  "landing_page",
] as const;

export type AttributionField = (typeof ATTRIBUTION_FIELDS)[number];
export type Attribution = Partial<Record<AttributionField, string>>;

const STORAGE_KEY = "mega_attribution";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

const CAMPAIGN_KEYS: AttributionField[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
];

function readStored(): Attribution | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: Attribution };
    if (!parsed?.at || Date.now() - parsed.at > MAX_AGE_MS) return null;
    return parsed.data ?? null;
  } catch {
    return null;
  }
}

function store(data: Attribution) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ at: Date.now(), data })
    );
  } catch {
    // Private mode or storage full: attribution is best effort.
  }
}

function externalReferrer(): string | undefined {
  const ref = document.referrer;
  if (!ref) return undefined;
  try {
    if (new URL(ref).host === window.location.host) return undefined;
  } catch {
    return undefined;
  }
  return ref;
}

/** Call once on page load. */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const fromUrl: Attribution = {};
  for (const key of CAMPAIGN_KEYS) {
    const v = params.get(key);
    if (v) fromUrl[key] = v.slice(0, 500);
  }
  const hasCampaign = Object.keys(fromUrl).length > 0;
  const existing = readStored();

  if (hasCampaign || !existing) {
    const ref = externalReferrer();
    store({
      ...fromUrl,
      ...(ref ? { referrer: ref.slice(0, 500) } : {}),
      landing_page: (window.location.origin + window.location.pathname + window.location.search).slice(0, 500),
    });
  }
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  return readStored() ?? {};
}
