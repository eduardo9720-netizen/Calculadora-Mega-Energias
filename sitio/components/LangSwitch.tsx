"use client";

import type { Lang } from "@/lib/content";

// Manual switch: saves the choice so "/" stops auto-detecting.
export default function LangSwitch({ lang, label, className }: { lang: Lang; label: string; className?: string }) {
  const other: Lang = lang === "es" ? "en" : "es";
  return (
    <a
      href={`/${other}`}
      hrefLang={other}
      className={className}
      onClick={() => {
        document.cookie = `mega_lang=${other}; path=/; max-age=31536000; samesite=lax`;
      }}
    >
      {label}
    </a>
  );
}
