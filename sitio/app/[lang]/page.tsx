import Image from "next/image";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import { Icon, WhatsAppIcon } from "@/components/Icons";
import LangSwitch from "@/components/LangSwitch";
import TrackedLink from "@/components/TrackedLink";
import { KWH_GENERATED, LANGS, PANELS_INSTALLED, SITE_URL, calculatorUrl, copy, whatsappUrl, type Lang } from "@/lib/content";

const btnPrimary = "inline-flex items-center justify-center rounded-full bg-accent-500 px-7 py-3.5 text-base font-semibold text-brand-950 transition hover:bg-accent-400";
const btnGhost = "inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/10";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!LANGS.includes(raw as Lang)) notFound();
  const lang = raw as Lang;
  const t = copy[lang];
  const wa = whatsappUrl(lang, "sitio");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Mega Energías",
    url: `${SITE_URL}/${lang}`,
    telephone: "+14357140712",
    email: "eduardo@megaenergias.com.mx",
    address: { "@type": "PostalAddress", streetAddress: "Col. Animas Bajas", addressLocality: "San José del Cabo", addressRegion: "Baja California Sur", postalCode: "23407", addressCountry: "MX" },
    areaServed: ["Los Cabos", "Baja California Sur", "México"],
    description: t.meta.description,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href={`/${lang}`} aria-label="Mega Energía Solar">
            <Image src="/logo/mega-wordmark.png" alt="MEGA Energía Solar" width={2758} height={605} priority className="h-7 w-auto sm:h-8" />
          </a>
          <nav className="hidden gap-7 text-sm font-medium text-brand-700 md:flex">
            <a href="#soluciones" className="hover:text-brand-950">{t.nav.solutions}</a>
            <a href="#tecnologia" className="hover:text-brand-950">{t.nav.tech}</a>
            <a href="#proyectos" className="hover:text-brand-950">{t.nav.projects}</a>
            <a href="#contacto" className="hover:text-brand-950">{t.nav.contact}</a>
          </nav>
          <div className="flex items-center gap-3">
            <LangSwitch lang={lang} label={lang === "es" ? "EN" : "ES"} className="rounded-full border border-brand-200 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-50" />
            <TrackedLink href={wa} event="whatsapp_click" place="barra" className="hidden rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 sm:inline-flex">
              {t.topbar} +1 (435) 714 0712
            </TrackedLink>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Portada */}
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 text-white">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-accent-500/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-accent-400/10 blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">
            <h1 className="max-w-3xl text-5xl leading-[1.05] sm:text-7xl">{t.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl">{t.hero.sub}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <TrackedLink href={calculatorUrl(lang, "hero")} event="calculator_click" place="hero" className={btnPrimary}>{t.hero.cta1}</TrackedLink>
              <TrackedLink href={wa} event="whatsapp_click" place="hero" className={btnGhost}>{t.hero.cta2}</TrackedLink>
            </div>
            <dl className="mt-14 flex flex-wrap gap-x-12 gap-y-6">
              <div><dt className="text-sm text-white/70">{t.hero.stats.panels}</dt><dd className="text-4xl font-semibold text-accent-400">{PANELS_INSTALLED}</dd></div>
              {KWH_GENERATED && (<div><dt className="text-sm text-white/70">{t.hero.stats.kwh}</dt><dd className="text-4xl font-semibold text-accent-400">{KWH_GENERATED}</dd></div>)}
              <div><dt className="text-sm text-white/70">{t.hero.stats.states}</dt><dd className="text-4xl font-semibold text-accent-400">9</dd></div>
            </dl>
          </div>
        </section>

        {/* 2. Soluciones */}
        <section id="soluciones" className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl sm:text-4xl">{t.solutions.title}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.solutions.items.map((s) => (
              <article key={s.t} className="rounded-2xl border border-brand-100 bg-brand-50/60 p-6">
                <div className="text-accent-700"><Icon name={s.i} /></div>
                <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
                <p className="mt-1.5 text-brand-700">{s.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Tecnología */}
        <section id="tecnologia" className="bg-brand-950 text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl">{t.tech.title}</h2>
              <p className="mt-5 text-lg text-white/80">{t.tech.text}</p>
            </div>
            <ul className="grid gap-3">
              {t.tech.points.map((p) => (
                <li key={p} className="flex items-center gap-3 rounded-xl bg-white/5 px-5 py-4">
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-accent-500" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Calculadora */}
        <section id="calculadora" className="mx-auto max-w-4xl px-5 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl">{t.calc.title}</h2>
          <p className="mt-4 text-lg text-brand-700">{t.calc.text}</p>
          <TrackedLink href={calculatorUrl(lang, "bloque")} event="calculator_click" place="bloque" className={`${btnPrimary} mt-8`}>{t.calc.cta}</TrackedLink>
        </section>

        {/* 5. Proyectos */}
        <section id="proyectos" className="bg-brand-50">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="text-3xl sm:text-4xl">{t.projects.title}</h2>
            <p className="mt-3 text-brand-700">{t.projects.sub}</p>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {[t.projects.cabos, t.projects.cabos, t.projects.mx].map((label, i) => (
                <div key={i} className="flex aspect-[4/3] items-end rounded-2xl border border-dashed border-brand-300 bg-white p-5">
                  <div>
                    <p className="font-semibold">{label}</p>
                    <p className="text-sm text-brand-500">{t.projects.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Ya tienes solar */}
        <section id="ya-tienes-solar" className="mx-auto max-w-4xl px-5 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl">{t.already.title}</h2>
          <p className="mt-4 text-lg text-brand-700">{t.already.text}</p>
          <TrackedLink href={whatsappUrl(lang, "ya_tengo_solar")} event="whatsapp_click" place="ya_tengo_solar" className={`${btnPrimary} mt-8`}>{t.already.cta}</TrackedLink>
        </section>

        {/* 7. Reseñas: se agregan cuando haya reseñas reales en Google. */}

        {/* 8. Dónde estamos */}
        <section id="donde" className="bg-brand-600 text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
            <div>
              <h2 className="text-3xl sm:text-4xl">{t.where.title}</h2>
              <p className="mt-4 text-lg text-white/85">{t.where.text}</p>
              <p className="mt-6 font-semibold">{t.where.cabos}</p>
              <address className="mt-1 not-italic text-white/85">
                Col. Animas Bajas, San José del Cabo, BCS, CP 23407<br />
                +1 (435) 714 0712<br />
                eduardo@megaenergias.com.mx
              </address>
            </div>
            <div>
              <p className="font-semibold">{t.where.national}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {t.where.states.map((s) => (
                  <li key={s} className="rounded-full bg-white/10 px-3 py-1.5 text-sm">{s}</li>
                ))}
              </ul>
              <p className="mt-6 font-semibold">{t.where.torreon}</p>
              <address className="mt-1 not-italic text-white/85">
                Blvd. el Tajito 240, El Tajito 27100, Torreón, Coah.<br />
                (871) 457 6162 · (871) 189 9871<br />
                ventas@megaenergias.com.mx
              </address>
            </div>
          </div>
        </section>

        {/* 9. Contacto */}
        <section id="contacto" className="mx-auto max-w-4xl px-5 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl">{t.contact.title}</h2>
          <ContactForm lang={lang} />
        </section>
      </main>

      <footer className="border-t border-brand-100 px-5 py-8 text-sm text-brand-500">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} {t.footer.rights}</span>
          <span className="flex gap-5">
            <a href="https://vrm.victronenergy.com" target="_blank" rel="noopener" className="hover:text-brand-950">{t.footer.monitor}</a>
            <LangSwitch lang={lang} label={t.footer.switch} className="hover:text-brand-950" />
          </span>
        </div>
      </footer>

      <TrackedLink href={wa} event="whatsapp_click" place="flotante" className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105">
        <WhatsAppIcon />
        <span className="sr-only">WhatsApp</span>
      </TrackedLink>
    </>
  );
}
