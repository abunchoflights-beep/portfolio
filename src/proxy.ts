import { NextRequest, NextResponse } from "next/server";
import { detectLocale, GEO_COUNTRY_COOKIE, LOCALE_COOKIE, ROOT_REDIRECT_COOKIE } from "@/lib/locale";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Normalize uppercase locale paths like /ES or /EN
  if (pathname === "/ES" || pathname.startsWith("/ES/")) {
    const url = request.nextUrl.clone();
    url.pathname = `/es${pathname.slice(3)}`;
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/EN" || pathname.startsWith("/EN/")) {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname.slice(3)}`;
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/") {
    const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
    const isExplicitCookie = cookieLocale === "en" || cookieLocale === "es";
    const acceptLanguage = request.headers.get("accept-language");
    const country =
      request.headers.get("x-vercel-ip-country") ??
      request.headers.get("cf-ipcountry") ??
      undefined;

    const locale = detectLocale({ cookieLocale, acceptLanguage, country });

    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;

    const res = NextResponse.redirect(url, 307);
    res.headers.set("Cache-Control", "private, no-store, no-cache, must-revalidate");
    res.headers.set("Vary", "Accept-Language, x-vercel-ip-country, cf-ipcountry, Cookie");

    if (country) {
      res.cookies.set(GEO_COUNTRY_COOKIE, country.trim().toUpperCase(), {
        path: "/",
        maxAge: 300,
        sameSite: "lax",
      });
    }

    if (locale === "en" && !isExplicitCookie) {
      res.cookies.set(ROOT_REDIRECT_COOKIE, "1", {
        path: "/",
        maxAge: 60,
        sameSite: "lax",
      });
    }

    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|images|favicon\\.ico|.*\\..*).*)"],
};
