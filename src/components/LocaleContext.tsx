"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DICTIONARIES, type Dictionary } from "@/data/dictionary";
import { LOCALE_COOKIE, type Locale } from "@/lib/locale";

type LocaleContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (next: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = next;
      if (next !== locale) {
        router.push(`/${next}`);
      }
    },
    [locale, router]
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
