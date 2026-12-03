import type { SystemMode } from "./types";
import { MODE_LABELS } from "./i18n";
import type { Attribution } from "./attribution";

const API = "https://api.hubapi.com";

export interface LeadPayload {
  name: string;
  phone: string;
  email: string;
  lang: "es" | "en";
  mode: SystemMode;
  intakeMode: "equipment" | "manual" | "cfe";
  dailyWhTotal?: number;
  panelCount?: number;
  batteryCount?: number | null;
  inverterKW?: number | null;
  notes?: string;
  receipt?: File;
  attribution: Attribution;
}

function token(): string {
  const t = process.env.HUBSPOT_TOKEN;
  if (!t) throw new Error("HubSpot no está configurado (falta HUBSPOT_TOKEN).");
  return t;
}

async function hs(path: string, init: RequestInit & { json?: unknown }) {
  const headers: Record<string, string> = { Authorization: `Bearer ${token()}` };
  let body = init.body;
  if (init.json !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(init.json);
  }
  return fetch(`${API}${path}`, { ...init, headers, body });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function splitName(full: string): { firstname: string; lastname?: string } {
  const parts = full.trim().split(/\s+/);
  const firstname = parts.shift() ?? full;
  return parts.length ? { firstname, lastname: parts.join(" ") } : { firstname };
}

/** Maps the stored attribution to the custom contact properties in HubSpot. */
function attributionProperties(a: Attribution): Record<string, string> {
  const props: Record<string, string> = {};
  if (a.utm_source) props.utm_source = a.utm_source;
  if (a.utm_medium) props.utm_medium = a.utm_medium;
  if (a.utm_campaign) props.utm_campaign = a.utm_campaign;
  if (a.utm_content) props.utm_content = a.utm_content;
  if (a.utm_term) props.utm_term = a.utm_term;
  if (a.fbclid) props.click_id = `fbclid:${a.fbclid}`;
  else if (a.gclid) props.click_id = `gclid:${a.gclid}`;
  if (a.landing_page) props.landing_page = a.landing_page;
  if (a.referrer) props.referrer_url = a.referrer;
  return props;
}

/**
 * Creates the contact. If the email already exists, returns the existing id
 * and leaves that contact's fields alone (its original source is kept; this
 * visit's campaign goes in the note). If the campaign properties are missing
 * in HubSpot, retries without them so the lead is never lost.
 */
async function createOrFindContact(
  base: Record<string, string>,
  extra: Record<string, string>
): Promise<{ id: string; existed: boolean }> {
  let res = await hs("/crm/v3/objects/contacts", {
    method: "POST",
    json: { properties: { ...base, ...extra } },
  });

  if (res.status === 400 && Object.keys(extra).length) {
    const text = await res.text();
    if (text.includes("PROPERTY_DOESNT_EXIST")) {
      console.error("HubSpot campaign properties missing, saving without them:", text);
      res = await hs("/crm/v3/objects/contacts", {
        method: "POST",
        json: { properties: base },
      });
    } else {
      throw new Error(`HubSpot contact error 400: ${text}`);
    }
  }

  if (res.status === 409) {
    const text = await res.text();
    const match = text.match(/Existing ID:\s*(\d+)/);
    if (match) return { id: match[1], existed: true };
    throw new Error(`HubSpot contact conflict: ${text}`);
  }
  if (!res.ok) {
    throw new Error(`HubSpot contact error ${res.status}: ${await res.text()}`);
  }
  const { id } = (await res.json()) as { id: string };
  return { id, existed: false };
}

async function uploadReceipt(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file, file.name || "recibo-de-luz");
  body.append("folderPath", "/calculadora-recibos");
  body.append("options", JSON.stringify({ access: "PRIVATE" }));
  const res = await hs("/files/v3/files", { method: "POST", body });
  if (!res.ok) {
    throw new Error(`HubSpot file upload error ${res.status}: ${await res.text()}`);
  }
  const { id } = (await res.json()) as { id: string };
  return id;
}

function noteBody(p: LeadPayload, existed: boolean, receiptFailed: boolean): string {
  const rows: [string, string | number | undefined | null][] = [
    ["Tipo de sistema", MODE_LABELS[p.mode].es],
    [
      "Cómo cotizó",
      p.intakeMode === "cfe"
        ? "Subió recibo de luz"
        : p.intakeMode === "manual"
          ? "Armó el sistema a mano"
          : "Eligió equipos",
    ],
    ["Wh/día", p.dailyWhTotal !== undefined ? Math.round(p.dailyWhTotal) : undefined],
    ["Paneles", p.panelCount],
    ["Baterías (litio, 48V)", p.batteryCount],
    [
      "Inversor (kW)",
      p.inverterKW !== undefined && p.inverterKW !== null
        ? Math.round(p.inverterKW * 100) / 100
        : undefined,
    ],
    ["Idioma", p.lang === "es" ? "Español" : "Inglés"],
    ["Notas del cliente", p.notes],
  ];
  const a = p.attribution;
  const origin: [string, string | undefined][] = [
    ["Fuente", a.utm_source],
    ["Medio", a.utm_medium],
    ["Campaña", a.utm_campaign],
    ["Anuncio", a.utm_content],
    ["Término", a.utm_term],
    ["Click de Meta", a.fbclid ? "sí" : undefined],
    ["Click de Google", a.gclid ? "sí" : undefined],
    ["Venía de", a.referrer],
    ["Página de entrada", a.landing_page],
  ];

  const li = (k: string, v: string | number) =>
    `<li><strong>${escapeHtml(k)}:</strong> ${escapeHtml(String(v))}</li>`;
  const list = (items: [string, string | number | undefined | null][]) =>
    items
      .filter(([, v]) => v !== undefined && v !== null && v !== "")
      .map(([k, v]) => li(k, v as string | number))
      .join("");

  const originList = list(origin) || li("Origen", "directo, sin campaña");
  return [
    `<p><strong>Cotización desde la calculadora web</strong>${existed ? " (contacto que ya existía)" : ""}</p>`,
    `<ul>${list(rows)}</ul>`,
    `<p><strong>De dónde vino</strong></p>`,
    `<ul>${originList}</ul>`,
    receiptFailed
      ? `<p>El cliente subió su recibo de luz pero no se pudo adjuntar. Pídeselo por WhatsApp.</p>`
      : "",
  ].join("");
}

/** Returns the HubSpot URL of the contact, for alerts. */
export async function createHubSpotLead(p: LeadPayload): Promise<{ recordUrl: string }> {
  const base: Record<string, string> = {
    ...splitName(p.name),
    email: p.email,
    phone: p.phone,
    origen_del_contacto: "calculadora_web",
    idioma: p.lang,
    hs_lead_status: "NEW",
    lifecyclestage: "lead",
    qu_te_interesa: MODE_LABELS[p.mode].es,
  };
  const { id: contactId, existed } = await createOrFindContact(
    base,
    attributionProperties(p.attribution)
  );

  let attachmentId: string | undefined;
  let receiptFailed = false;
  if (p.receipt) {
    try {
      attachmentId = await uploadReceipt(p.receipt);
    } catch (err) {
      console.error("Failed to upload receipt to HubSpot:", err);
      receiptFailed = true;
    }
  }

  const properties: Record<string, string> = {
    hs_timestamp: new Date().toISOString(),
    hs_note_body: noteBody(p, existed, receiptFailed),
  };
  if (attachmentId) properties.hs_attachment_ids = attachmentId;

  const res = await hs("/crm/v3/objects/notes", {
    method: "POST",
    json: {
      properties,
      associations: [
        {
          to: { id: contactId },
          // 202 = note to contact (HubSpot defined)
          types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 202 }],
        },
      ],
    },
  });
  if (!res.ok) {
    // The contact is already saved; a missing note should not fail the lead.
    console.error(`HubSpot note error ${res.status}: ${await res.text()}`);
  }

  const portal = process.env.HUBSPOT_PORTAL_ID || "52337659";
  return { recordUrl: `https://app.hubspot.com/contacts/${portal}/record/0-1/${contactId}` };
}
