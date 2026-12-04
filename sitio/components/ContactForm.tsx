"use client";

import { useState } from "react";
import { getAttribution } from "@/lib/attribution";
import type { Lang } from "@/lib/content";
import { copy } from "@/lib/content";

export default function ContactForm({ lang }: { lang: Lang }) {
  const t = copy[lang].contact;
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err" | "missing">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!String(data.get("name") || "").trim() || !String(data.get("phone") || "").trim()) {
      setState("missing");
      return;
    }
    setState("sending");
    data.set("lang", lang);
    data.set("attribution", JSON.stringify(getAttribution()));
    try {
      const res = await fetch("/api/contacto", { method: "POST", body: data });
      if (!res.ok) throw new Error(String(res.status));
      window.gtag?.("event", "generate_lead", { place: "formulario" });
      window.fbq?.("track", "Lead");
      form.reset();
      setState("ok");
    } catch {
      setState("err");
    }
  }

  const input = "w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-base outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-200";

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-8 grid max-w-xl gap-4 text-left">
      <input name="company_site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="grid gap-1 text-sm font-medium">
        {t.name}
        <input name="name" autoComplete="name" className={input} />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        {t.phone}
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={input} />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        {t.type}
        <select name="type" className={input} defaultValue={t.types[0]}>
          {t.types.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-full bg-accent-500 px-6 py-3 text-base font-semibold text-brand-950 transition hover:bg-accent-400 disabled:opacity-60"
      >
        {state === "sending" ? t.sending : t.send}
      </button>
      <p role="status" className="min-h-6 text-sm">
        {state === "ok" && t.ok}
        {state === "err" && t.err}
        {state === "missing" && t.required}
      </p>
    </form>
  );
}
