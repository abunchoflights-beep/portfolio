"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DICTIONARIES, type Dictionary } from "@/data/dictionary";
import {
  GEO_COUNTRY_COOKIE,
  isLatamOrSpainLanguageTag,
  isSpanishCountry,
  LOCALE_COOKIE,
  ROOT_REDIRECT_COOKIE,
  type Locale,
} from "@/lib/locale";

type LocaleContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (next: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readCookie(name: string): string | undefined {
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : undefined;
}

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Client fallback for mobile WebViews / synced browsers where HTTP Accept-Language
  // differs from the device's navigator.language, or if "/" was served from cache.
  useEffect(() => {
    const explicit = readCookie(LOCALE_COOKIE);
    const fromRoot = readCookie(ROOT_REDIRECT_COOKIE) === "1";
    if (fromRoot) {
      document.cookie = `${ROOT_REDIRECT_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
    }

    if (explicit === "en" || explicit === "es") return;
    if (!fromRoot && pathname !== "/") return;

    const navLang = (navigator.languages?.[0] || navigator.language || "").toLowerCase().replace("_", "-");
    const geoCountry = readCookie(GEO_COUNTRY_COOKIE);

    const shouldUseSpanish =
      navLang.startsWith("es") &&
      (isSpanishCountry(geoCountry) || isLatamOrSpainLanguageTag(navLang) || !geoCountry);

    if (shouldUseSpanish && (locale !== "es" || pathname === "/")) {
      router.replace("/es");
    }
  }, [locale, pathname, router]);

  const setLocale = useCallback(
    (next: Locale) => {
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = next;
      if (next !== locale || pathname === "/") {
        router.push(`/${next}`);
      }
    },
    [locale, pathname, router]
  );

  return (
    <LocaleContext.Provider value={{ locale, t: DICTIONARIES[locale], setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return ctx;
}
