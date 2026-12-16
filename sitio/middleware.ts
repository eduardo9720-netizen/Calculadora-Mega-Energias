import { NextRequest, NextResponse } from "next/server";

// "/" sends each visitor to /es or /en: the saved choice first, then the
// browser's language. English browsers get English; everything else gets Spanish.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/es" || pathname === "/en") {
    // Guess the region from the visitor's location: Baja California Sur and
    // visitors from abroad see Los Cabos, the rest of Mexico sees Interior.
    const country = req.headers.get("x-vercel-ip-country");
    const region = req.headers.get("x-vercel-ip-country-region");
    const res = NextResponse.next();
    if (country && !req.cookies.get("mega_geo")) {
      const geo = country !== "MX" || region === "BCS" ? "cabos" : "mx";
      res.cookies.set("mega_geo", geo, { path: "/", maxAge: 60 * 60 * 24 });
    }
    return res;
  }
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

export const config = { matcher: ["/", "/es", "/en"] };
