import { NextRequest, NextResponse } from "next/server";

const API = "https://api.hubapi.com";
const TYPES_MAX = 120;

function splitName(full: string): Record<string, string> {
  const parts = full.trim().split(/\s+/);
  const firstname = parts.shift() ?? full;
  return parts.length ? { firstname, lastname: parts.join(" ") } : { firstname };
}

async function post(token: string, props: Record<string, string>) {
  return fetch(`${API}/crm/v3/objects/contacts`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ properties: props }),
  });
}

export async function POST(req: NextRequest) {
  const token = process.env.HUBSPOT_TOKEN;
  if (!token) return NextResponse.json({ error: "not configured" }, { status: 500 });

  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "bad request" }, { status: 400 });
  const s = (k: string) => (typeof form.get(k) === "string" ? (form.get(k) as string).trim() : "");

  // Honeypot: bots fill the hidden field.
  if (s("company_site")) return NextResponse.json({ ok: true });

  const name = s("name").slice(0, 120);
  const phone = s("phone").slice(0, 40);
  if (!name || !phone) return NextResponse.json({ error: "name and phone required" }, { status: 400 });

  let attr: Record<string, string> = {};
  try {
    attr = JSON.parse(s("attribution") || "{}");
  } catch {}
  const pick = (k: string) => (typeof attr[k] === "string" ? attr[k].slice(0, 500) : undefined);

  const base: Record<string, string> = {
    ...splitName(name),
    phone,
    message: `Sitio web (${s("lang") === "en" ? "EN" : "ES"}, ${s("region") === "mx" ? "Interior del país" : "Baja California Sur"}). Necesita: ${s("type").slice(0, TYPES_MAX)}`,
  };
  const extra: Record<string, string> = { origen_del_contacto: "sitio_web" };
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "landing_page"]) {
    const v = pick(k);
    if (v) extra[k] = v;
  }
  const ref = pick("referrer");
  if (ref) extra.referrer_url = ref;
  const click = pick("fbclid") ? `fbclid:${pick("fbclid")}` : pick("gclid") ? `gclid:${pick("gclid")}` : undefined;
  if (click) extra.click_id = click;

  // If a custom property or its option is missing in HubSpot, keep the lead anyway.
  let res = await post(token, { ...base, ...extra });
  if (res.status === 400) res = await post(token, base);
  // A repeat phone number or contact: the lead already exists in HubSpot.
  if (res.status === 409) return NextResponse.json({ ok: true });
  if (!res.ok) {
    console.error("HubSpot error", res.status, await res.text());
    return NextResponse.json({ error: "hubspot" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
