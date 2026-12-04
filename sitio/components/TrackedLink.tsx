"use client";

import type { ReactNode } from "react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

// Link that reports the click to GA4 and the Meta pixel before leaving.
export default function TrackedLink({
  href,
  event,
  place,
  className,
  children,
  external = true,
}: {
  href: string;
  event: "whatsapp_click" | "calculator_click";
  place: string;
  className?: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      onClick={() => {
        window.gtag?.("event", event, { place });
        window.fbq?.("trackCustom", event === "whatsapp_click" ? "WhatsAppClick" : "CalculatorClick", { place });
      }}
    >
      {children}
    </a>
  );
}
