import type { SystemMode } from "./types";
import { MODE_LABELS } from "./i18n";

// Instant email to the sales team when a new lead lands, sent through Resend
// (https://resend.com). Optional: if RESEND_API_KEY or LEAD_ALERT_TO are not
// set, the alert is skipped and the lead is still saved to the CRM.

export interface LeadAlert {
  name: string;
  phone: string;
  email: string;
  lang: "es" | "en";
  mode: SystemMode;
  intakeMode: "equipment" | "cfe" | "manual";
  dailyWhTotal?: number;
  panelCount?: number;
  batteryCount?: number | null;
  inverterKW?: number | null;
  notes?: string;
  hasReceipt: boolean;
  // Link to the lead in the CRM (HubSpot contact).
  recordUrl?: string;
}

const INTAKE_LABELS: Record<LeadAlert["intakeMode"], string> = {
  equipment: "Eligió equipos",
  cfe: "Subió recibo CFE",
  manual: "Armó el sistema a mano",
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// wa.me needs the number in international format, digits only. Most leads
// type a 10 digit Mexican number, so those get the 52 country code.
export function toWhatsAppNumber(phone: string): string | null {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length === 10) digits = `52${digits}`;
  if (digits.length === 13 && digits.startsWith("521")) {
    digits = `52${digits.slice(3)}`;
  }
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

// First WhatsApp to a calculator lead. They already know what we do, so it
// goes straight to their result and asks for the one thing needed to turn it
// into a real proposal: a site visit for off grid, the CFE bill when the
// house is on the grid (or a visit if they already uploaded the bill).
// Hybrid modes always come with full or partial backup chosen in the
// calculator, so there is nothing left to ask about backup.
export function whatsAppOpener(lead: LeadAlert): string {
  const en = lead.lang === "en";
  const firstName = lead.name.split(/\s+/)[0] || lead.name;
  const target: Record<SystemMode, [string, string]> = {
    "off-grid": ["tu casa fuera de la red", "your off grid home"],
    "respaldo-total": ["tu sistema con respaldo total", "your system with full backup"],
    "respaldo-parcial": ["tu sistema con respaldo parcial", "your system with partial backup"],
    "sin-respaldo": ["tu sistema conectado a la red", "your grid-tied system"],
  };
  const askVisit = lead.mode === "off-grid" || lead.hasReceipt;
  const ask = en
    ? askVisit
      ? "would it work for you if I came to see the house this week?"
      : "could you send me a photo of your electricity bill?"
    : askVisit
      ? "¿te queda bien que vaya a ver la casa esta semana?"
      : "¿me mandas una foto de tu recibo de luz?";
  return en
    ? `Hi ${firstName}, this is Eduardo. I saw what the calculator gave you for ${target[lead.mode][1]}. To turn it into a real proposal, ${ask}`
    : `Hola ${firstName}, soy Eduardo. Vi lo que te dio la calculadora para ${target[lead.mode][0]}. Para pasarlo a una propuesta real, ${ask}`;
}

export function whatsAppLink(lead: LeadAlert): string | null {
  const number = toWhatsAppNumber(lead.phone);
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsAppOpener(lead))}`;
}

export function buildLeadAlertEmail(lead: LeadAlert): {
  subject: string;
  html: string;
  text: string;
} {
  const modeLabel = MODE_LABELS[lead.mode].es;
  const wa = whatsAppLink(lead);

  const rows: [string, string][] = [
    ["Nombre", lead.name],
    ["Teléfono", lead.phone],
    ["Correo", lead.email],
    ["Idioma", lead.lang === "en" ? "Inglés" : "Español"],
    ["Tipo de sistema", modeLabel],
    ["Cómo cotizó", INTAKE_LABELS[lead.intakeMode]],
  ];
  if (lead.dailyWhTotal) rows.push(["Consumo", `${Math.round(lead.dailyWhTotal).toLocaleString("es-MX")} Wh/día`]);
  if (lead.panelCount) rows.push(["Paneles", String(lead.panelCount)]);
  if (lead.batteryCount) rows.push(["Baterías", String(lead.batteryCount)]);
  if (lead.inverterKW) rows.push(["Inversor", `${Math.round(lead.inverterKW * 100) / 100} kW`]);
  if (lead.hasReceipt) rows.push(["Recibo CFE", "Sí, adjunto en la ficha"]);
  if (lead.notes) rows.push(["Notas", lead.notes]);

  const subject = `Nuevo lead: ${lead.name} (${modeLabel})`;

  const button = (href: string, label: string, color: string) =>
    `<a href="${escapeHtml(href)}" style="display:inline-block;padding:12px 20px;margin:0 8px 8px 0;background:${color};color:#ffffff;text-decoration:none;border-radius:6px;font-weight:600">${label}</a>`;

  const html = `<!DOCTYPE html>
<html><body style="font-family:Arial,Helvetica,sans-serif;color:#1f2937;max-width:560px;margin:0 auto;padding:16px">
<h2 style="margin:0 0 4px">Nuevo lead de la calculadora</h2>
<p style="margin:0 0 16px;color:#6b7280">Escríbele pronto, el primero que contesta se lleva la venta.</p>
<div style="margin-bottom:16px">
${wa ? button(wa, "Escribir por WhatsApp", "#25D366") : ""}
${lead.recordUrl ? button(lead.recordUrl, "Abrir ficha del lead", "#111827") : ""}
</div>
<table style="border-collapse:collapse;width:100%">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:6px 8px;border-bottom:1px solid #e5e7eb;color:#6b7280;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td><td style="padding:6px 8px;border-bottom:1px solid #e5e7eb;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
  )
  .join("\n")}
</table>
</body></html>`;

  const text = [
    "Nuevo lead de la calculadora",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    wa ? `WhatsApp: ${wa}` : "",
    lead.recordUrl ? `Ficha: ${lead.recordUrl}` : "",
  ]
    .filter((l, i, a) => l !== "" || a[i - 1] !== "")
    .join("\n");

  return { subject, html, text };
}

export async function sendLeadAlert(lead: LeadAlert): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.LEAD_ALERT_TO ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!apiKey || to.length === 0) {
    console.warn("Lead alert skipped: RESEND_API_KEY or LEAD_ALERT_TO not set.");
    return;
  }
  const from =
    process.env.LEAD_ALERT_FROM || "Mega Energías <onboarding@resend.dev>";

  const { subject, html, text } = buildLeadAlertEmail(lead);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      html,
      text,
      // Hitting "Reply" in the email goes straight to the client.
      reply_to: lead.email,
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend error ${res.status}: ${await res.text()}`);
  }
}

// WhatsApp alert to the owner's own phone through CallMeBot
// (https://www.callmebot.com/blog/free-api-whatsapp-messages/). Free, no Meta
// verification needed. One time setup: save the CallMeBot number in your
// contacts, send it "I allow callmebot to send me messages", and it replies
// with your apikey. Optional: skipped if CALLMEBOT_PHONE / CALLMEBOT_APIKEY
// are not set.
export function buildLeadAlertWhatsApp(lead: LeadAlert): string {
  const modeLabel = MODE_LABELS[lead.mode].es;
  const wa = whatsAppLink(lead);
  const lines = [
    `*Nuevo lead Mega Energías*`,
    `${lead.name}`,
    `Tel: ${lead.phone}`,
    `Correo: ${lead.email}`,
    `Sistema: ${modeLabel} (${INTAKE_LABELS[lead.intakeMode].toLowerCase()})`,
  ];
  const sizing = [
    lead.dailyWhTotal ? `${Math.round(lead.dailyWhTotal).toLocaleString("es-MX")} Wh/día` : "",
    lead.panelCount ? `${lead.panelCount} paneles` : "",
    lead.batteryCount ? `${lead.batteryCount} baterías` : "",
    lead.inverterKW ? `inversor ${Math.round(lead.inverterKW * 100) / 100} kW` : "",
  ].filter(Boolean);
  if (sizing.length) lines.push(sizing.join(", "));
  if (lead.hasReceipt) lines.push("Subió recibo CFE");
  if (lead.lang === "en") lines.push("Cliente en inglés");
  if (lead.notes) lines.push(`Notas: ${lead.notes.slice(0, 300)}`);
  if (wa) lines.push("", `Escribirle: ${wa}`);
  if (lead.recordUrl) lines.push(`Ficha: ${lead.recordUrl}`);
  return lines.join("\n");
}

export async function sendLeadWhatsApp(lead: LeadAlert): Promise<void> {
  const phone = process.env.CALLMEBOT_PHONE;
  const apiKey = process.env.CALLMEBOT_APIKEY;
  if (!phone || !apiKey) {
    console.warn("WhatsApp lead alert skipped: CALLMEBOT_PHONE or CALLMEBOT_APIKEY not set.");
    return;
  }
  const url =
    "https://api.callmebot.com/whatsapp.php?" +
    new URLSearchParams({
      phone: phone.replace(/[^\d+]/g, ""),
      text: buildLeadAlertWhatsApp(lead),
      apikey: apiKey,
    }).toString();
  const res = await fetch(url);
  const body = await res.text();
  if (!res.ok || /error|invalid/i.test(body)) {
    throw new Error(`CallMeBot error ${res.status}: ${body.slice(0, 300)}`);
  }
}

// Telegram alert through your own bot. Free, instant, no third party.
// Setup: create a bot with @BotFather (gives TELEGRAM_BOT_TOKEN), send it any
// message, then open https://api.telegram.org/bot<TOKEN>/getUpdates and copy
// message.chat.id as TELEGRAM_CHAT_ID. Optional: skipped if either is unset.
export async function sendLeadTelegram(lead: LeadAlert): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.warn("Telegram lead alert skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not set.");
    return;
  }
  // Same text as the WhatsApp alert, minus the raw links: they become buttons.
  const text = buildLeadAlertWhatsApp({ ...lead, recordUrl: undefined })
    .split("\n")
    .filter((l) => !l.startsWith("Escribirle: "))
    .join("\n")
    .replace(/^\*(.*)\*$/m, "$1")
    .trim();
  const buttons: { text: string; url: string }[] = [];
  const wa = whatsAppLink(lead);
  if (wa) buttons.push({ text: "Escribir por WhatsApp", url: wa });
  if (lead.recordUrl) buttons.push({ text: "Abrir ficha", url: lead.recordUrl });

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      disable_web_page_preview: true,
      ...(buttons.length
        ? { reply_markup: { inline_keyboard: buttons.map((b) => [b]) } }
        : {}),
    }),
  });
  if (!res.ok) {
    throw new Error(`Telegram error ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
}

// Fires every configured channel; one failing never blocks the others.
export async function notifyNewLead(lead: LeadAlert): Promise<void> {
  const results = await Promise.allSettled([
    sendLeadTelegram(lead),
    sendLeadWhatsApp(lead),
    sendLeadAlert(lead),
  ]);
  for (const r of results) {
    if (r.status === "rejected") console.error("Lead alert failed:", r.reason);
  }
}
