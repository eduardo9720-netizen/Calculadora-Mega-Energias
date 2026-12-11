"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { captureAttribution } from "@/lib/attribution";

// Public ids (they ship in the page anyway). Env vars override them.
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "3053755511645215";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-CM2VZTF15G";

// Measurement loads only after the visitor accepts cookies. The banner lives in
// the page script, which saves the choice in localStorage ("mega_consent") and
// fires a "mega-consent" event. Attribution (UTMs) is stored locally either
// way, so a lead who declines cookies is still credited to the right campaign.
export default function Analytics() {
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    captureAttribution();
    try {
      if (window.localStorage.getItem("mega_consent") === "1") setConsent(true);
    } catch {}
    const on = (e: Event) => setConsent(Boolean((e as CustomEvent).detail));
    window.addEventListener("mega-consent", on);
    return () => window.removeEventListener("mega-consent", on);
  }, []);

  if (!consent) return null;
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', ${JSON.stringify(META_PIXEL_ID)});
fbq('track', 'PageView');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', ${JSON.stringify(GA_ID)});`}
      </Script>
    </>
  );
}
