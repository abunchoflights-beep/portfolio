import { NextRequest, NextResponse } from "next/server";
import { detectLocale, LOCALE_COOKIE } from "@/lib/locale";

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
    const acceptLanguage = request.headers.get("accept-language");
    const country =
      request.headers.get("x-vercel-ip-country") ??
      request.headers.get("cf-ipcountry");

    const locale = detectLocale({ cookieLocale, acceptLanguage, country });

    const varyHeaders = "Accept-Language, x-vercel-ip-country, cf-ipcountry, Cookie";

    if (locale === "es") {
      const url = request.nextUrl.clone();
      url.pathname = "/es";
      const res = NextResponse.redirect(url, 307);
      res.headers.set("Vary", varyHeaders);
      return res;
    }

    const url = request.nextUrl.clone();
    url.pathname = "/en";
    const res = NextResponse.rewrite(url);
    res.headers.set("Vary", varyHeaders);
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|images|favicon\\.ico|.*\\..*).*)"],
};
