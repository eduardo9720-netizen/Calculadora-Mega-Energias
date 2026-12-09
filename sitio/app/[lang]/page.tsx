import Script from "next/script";
import { notFound } from "next/navigation";
import { LANGS, getShell, jsonLd, type Lang } from "@/lib/meta";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  const l = lang as Lang;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `window.__LANG=${JSON.stringify(l)};` }} />
      <div dangerouslySetInnerHTML={{ __html: getShell(l) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(l)) }} />
      <Script src="/experience.js?v=20261209c" strategy="afterInteractive" />
    </>
  );
}
