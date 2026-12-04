import { NextRequest, NextResponse } from "next/server";

// "/" sends each visitor to /es or /en: the saved choice first, then the
// browser's language. English browsers get English; everything else gets Spanish.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname !== "/") return NextResponse.next();

  const saved = req.cookies.get("mega_lang")?.value;
  let lang: "es" | "en" = "es";
  if (saved === "es" || saved === "en") {
    lang = saved;
  } else {
    const accept = (req.headers.get("accept-language") || "").toLowerCase();
    const first = accept.split(",")[0]?.trim() || "";
    lang = first.startsWith("en") ? "en" : "es";
  }
  const url = req.nextUrl.clone();
  url.pathname = `/${lang}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = { matcher: ["/"] };
