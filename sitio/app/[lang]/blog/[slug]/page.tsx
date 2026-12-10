import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogFrame from "@/components/BlogFrame";
import { ARTICLES, getArticle, type Block } from "@/lib/blog/articles";
import { calcUrl, T, waUrl } from "@/lib/blog/links";
import { LANGS, SITE_URL, type Lang } from "@/lib/meta";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => ARTICLES.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const a = getArticle(slug);
  if (!a || !LANGS.includes(lang as Lang)) return {};
  const v = a[lang as Lang];
  return {
    title: v.seoTitle,
    description: v.desc,
    alternates: {
      canonical: `/${lang}/blog/${slug}`,
      languages: { "es-MX": `/es/blog/${slug}`, en: `/en/blog/${slug}`, "x-default": `/es/blog/${slug}` },
    },
    openGraph: {
      title: v.seoTitle,
      description: v.desc,
      url: `/${lang}/blog/${slug}`,
      siteName: "Mega Energías",
      type: "article",
      publishedTime: a.date,
      locale: lang === "es" ? "es_MX" : "en_US",
      images: ["/img/hero.jpg"],
    },
  };
}

// **bold** markers inside a string become <strong>.
function rich(x: string) {
  return x.split(/(\*\*.+?\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g).map((part, i) => {
    const b = part.match(/^\*\*(.+)\*\*$/);
    if (b) return <strong key={i}>{b[1]}</strong>;
    const a = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (a) return <a key={i} href={a[2]} target="_blank" rel="noopener noreferrer">{a[1]}</a>;
    return part;
  });
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) =>
        b.t === "p" ? (
          <p key={i}>{rich(b.x)}</p>
        ) : b.t === "ul" ? (
          <ul key={i}>{b.x.map((li, j) => <li key={j}>{rich(li)}</li>)}</ul>
        ) : (
          <ol key={i}>{b.x.map((li, j) => <li key={j}>{rich(li)}</li>)}</ol>
        ),
      )}
    </>
  );
}

export default async function ArticlePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const a = getArticle(slug);
  if (!a || !LANGS.includes(lang as Lang)) notFound();
  const l = lang as Lang;
  const v = a[l];
  const t = T[l];
  const url = `${SITE_URL}/${l}/blog/${slug}`;
  const org = { "@type": "Organization", name: "Mega Energías", url: SITE_URL, logo: `${SITE_URL}/img/logo-white.png` };
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: v.seoTitle,
      description: v.desc,
      inLanguage: l === "es" ? "es-MX" : "en",
      datePublished: a.date,
      dateModified: a.date,
      author: org,
      publisher: org,
      mainEntityOfPage: url,
      image: `${SITE_URL}/img/hero.jpg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: v.faq.map(([q, ans]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: ans } })),
    },
  ];
  const others = ARTICLES.filter((o) => o.slug !== slug);
  return (
    <BlogFrame lang={l} path={`/blog/${slug}`}>
      <article className="bl">
        <Link className="crumb" href={`/${l}/blog`}>← {t.blog}</Link>
        <h1 className="disp">{v.seoTitle}</h1>
        <div className="short">
          <b>{t.short}</b>
          <p>{rich(v.short)}</p>
        </div>
        {v.sections.map((s) => (
          <section key={s.h}>
            <h2 className="disp">{s.h}</h2>
            <Blocks blocks={s.blocks} />
          </section>
        ))}
        <h2 className="disp">{t.faq}</h2>
        <div>
          {v.faq.map(([q, ans]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{ans}</p>
            </details>
          ))}
        </div>
        <p style={{ marginTop: 28 }}>{v.next}</p>
        <div className="cta">
          <a className="btn p" href={calcUrl(l, slug)}>{t.calc} →</a>
          <a className="btn g" href={waUrl(l, v.seoTitle)}>{t.wa}</a>
        </div>
        <h2 className="disp">{t.more}</h2>
        <div className="more">
          {others.map((o) => (
            <Link key={o.slug} href={`/${l}/blog/${o.slug}`}>
              <div className="card">
                <h3 className="disp">{o[l].seoTitle}</h3>
                <p>{o[l].card}</p>
              </div>
            </Link>
          ))}
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </BlogFrame>
  );
}
