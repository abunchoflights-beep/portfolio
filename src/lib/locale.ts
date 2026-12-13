export type Locale = "en" | "es";

export const LOCALE_COOKIE = "portfolio_locale";

/**
 * Countries where Spanish is the primary/majority spoken language.
 * Explicitly prioritizes Colombia (CO), Mexico (MX), and Spain (ES),
 * along with the rest of Spanish-speaking Latin America & Equatorial Guinea.
 * All other countries (where English is spoken more than Spanish or is the
 * international default) default to English unless overridden.
 */
export const SPANISH_COUNTRIES = new Set([
  "CO", // Colombia
  "MX", // Mexico
  "ES", // Spain
  "AR", // Argentina
  "BO", // Bolivia
  "CL", // Chile
  "CR", // Costa Rica
  "CU", // Cuba
  "DO", // Dominican Republic
  "EC", // Ecuador
  "GQ", // Equatorial Guinea
  "GT", // Guatemala
  "HN", // Honduras
  "NI", // Nicaragua
  "PA", // Panama
  "PE", // Peru
  "PR", // Puerto Rico
  "PY", // Paraguay
  "SV", // El Salvador
  "UY", // Uruguay
  "VE", // Venezuela
]);

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "es";
}

/**
 * Parses an HTTP `Accept-Language` header respecting `q`-values and returns the
 * primary base language subtag (e.g., `"en"`, `"es"`), or `null` if absent.
 */
export function parsePrimaryAcceptLanguage(header: string | undefined | null): string | null {
  if (!header) return null;

  const parsed = header
    .split(",")
    .map((part, idx) => {
      const [rawTag, ...params] = part.trim().split(";");
      const tag = rawTag?.trim().toLowerCase();
      if (!tag || tag === "*") return null;

      let q = 1;
      for (const param of params) {
        const [k, v] = param.trim().split("=");
        if (k === "q" && v !== undefined) {
          const n = Number.parseFloat(v);
          if (!Number.isNaN(n)) q = n;
        }
      }
      return { base: tag.split("-")[0], q, idx };
    })
    .filter((item): item is { base: string; q: number; idx: number } => item !== null && item.q > 0)
    .sort((a, b) => b.q - a.q || a.idx - b.idx);

  return parsed[0]?.base ?? null;
}

/**
 * Resolves the visitor's default locale with the following precedence:
 * 1. Explicit user preference cookie (`portfolio_locale`).
 * 2. Browser / device primary language in English -> English (`"en"`).
 * 3. Visitor country (`x-vercel-ip-country` / `cf-ipcountry`):
 *    - Colombia, Mexico, Spain (and Spanish-majority countries) -> Spanish (`"es"`).
 *    - English-majority / other countries -> English (`"en"`).
 * 4. Local fallback when no country header is present -> honor Spanish browser language, else English.
 */
export function detectLocale(params: {
  cookieLocale?: string | null;
  acceptLanguage?: string | null;
  country?: string | null;
}): Locale {
  if (isLocale(params.cookieLocale)) {
    return params.cookieLocale;
  }

  const browserLang = parsePrimaryAcceptLanguage(params.acceptLanguage);
  if (browserLang === "en") {
    return "en";
  }

  const country = params.country?.trim().toUpperCase();
  if (country) {
    return SPANISH_COUNTRIES.has(country) ? "es" : "en";
  }

  if (browserLang === "es") {
    return "es";
  }

  return "en";
}
