import Link from "next/link";
import { CITIES } from "@/lib/cities";
import type { Lang } from "@/lib/meta";
import { calcUrl, T } from "@/lib/blog/links";

// Header and footer for blog pages, in the same look as the main page.
export default function BlogFrame({ lang, path, children }: { lang: Lang; path: string; children: React.ReactNode }) {
  const t = T[lang];
  return (
    <>
      <header className="hd">
        <div className="wrap">
          <Link href={`/${lang}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo" alt="MEGA Energía Solar" src="/img/logo-white.png" />
          </Link>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a className="btn p" style={{ padding: "9px 18px", fontSize: 13 }} href={calcUrl(lang, "header")}>
              {t.calc}
            </a>
            <span className="lsw" role="group">
              <a className={lang === "es" ? "on" : ""} href={`/es${path}`} hrefLang="es-MX">ES</a>
              <a className={lang === "en" ? "on" : ""} href={`/en${path}`} hrefLang="en">EN</a>
            </span>
          </span>
        </div>
      </header>
      <main>{children}</main>
      <footer className="foot" style={{ marginTop: 56 }}>
        <div className="wrap">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="MEGA" src="/img/logo-white.png" style={{ height: 44 }} />
            <span className="disp" style={{ color: "#e9ad5b", letterSpacing: ".34em", fontSize: 13, display: "block", margin: "6px 0 0 3px" }}>
              ENERGÍA SOLAR
            </span>
          </div>
          <p>
            <b>San José del Cabo</b> · +1 (435) 714 0712 · eduardo@megaenergias.com.mx
            <br />
            <Link href={`/${lang}`} style={{ color: "#e9ad5b" }}>{t.home}</Link> · <Link href={`/${lang}/blog`} style={{ color: "#e9ad5b" }}>{t.blog}</Link>
            <br />
            {CITIES.map((c, i) => (
              <span key={c.slug}>{i ? " · " : ""}<Link href={`/${lang}/solar/${c.slug}`} style={{ color: "#e9ad5b" }}>{c.name}</Link></span>
            ))}
          </p>
        </div>
      </footer>
    </>
  );
}
