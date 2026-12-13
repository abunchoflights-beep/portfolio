export type Locale = "en" | "es";

export const LOCALE_COOKIE = "portfolio_locale";
export const GEO_COUNTRY_COOKIE = "portfolio_geo_country";
export const ROOT_REDIRECT_COOKIE = "portfolio_from_root";

/**
 * Countries where Spanish is the primary/majority spoken language.
 * Explicitly covers Colombia (CO), Mexico (MX), and Spain (ES),
 * along with the rest of Spanish-speaking Latin America & Equatorial Guinea.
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

const LATAM_SPAIN_LANG_TAGS = new Set([
  "es-co",
  "es-mx",
  "es-es",
  "es-419",
  "es-ar",
  "es-cl",
  "es-pe",
  "es-ec",
  "es-ve",
  "es-uy",
  "es-py",
  "es-bo",
  "es-cr",
  "es-pa",
  "es-gt",
  "es-hn",
  "es-sv",
  "es-ni",
  "es-do",
  "es-cu",
  "es-pr",
]);

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "es";
}

export function isSpanishCountry(country: string | undefined | null): boolean {
  if (!country) return false;
  return SPANISH_COUNTRIES.has(country.trim().toUpperCase());
}

export function isLatamOrSpainLanguageTag(tag: string | undefined | null): boolean {
  if (!tag) return false;
  return LATAM_SPAIN_LANG_TAGS.has(tag.trim().toLowerCase().replace("_", "-"));
}

/**
 * Parses an HTTP `Accept-Language` header respecting `q`-values and returns the
 * normalized full tag (e.g., `"es-co"`, `"en-us"`) and base subtag (`"es"`, `"en"`).
 */
export function parsePrimaryAcceptLanguage(
  header: string | undefined | null
): { tag: string; base: string } | null {
  if (!header) return null;

  const parsed = header
    .split(",")
    .map((part, idx) => {
      const [rawTag, ...params] = part.trim().split(";");
      const tag = rawTag?.trim().toLowerCase().replace("_", "-");
      if (!tag || tag === "*") return null;

      let q = 1;
      for (const param of params) {
        const [k, v] = param.trim().split("=");
        if (k === "q" && v !== undefined) {
          const n = Number.parseFloat(v);
          if (!Number.isNaN(n)) q = n;
        }
      }
      const base = tag.split("-")[0];
      return { tag, base, q, idx };
    })
    .filter((item): item is { tag: string; base: string; q: number; idx: number } => item !== null && item.q > 0)
    .sort((a, b) => b.q - a.q || a.idx - b.idx);

  return parsed[0] ? { tag: parsed[0].tag, base: parsed[0].base } : null;
}

/**
 * Resolves the visitor's default locale with the following precedence:
 * 1. Explicit user preference cookie (`portfolio_locale`).
 * 2. Browser / device primary language in English -> English (`"en"`).
 * 3. Visitor country (`x-vercel-ip-country` / `cf-ipcountry`):
 *    - Colombia, Mexico, Spain (and Spanish-majority countries) -> Spanish (`"es"`).
 *    - Non-Spanish countries (e.g., US, GB, CA, AU): if the browser explicitly reports a
 *      Spanish country tag like `es-CO` / `es-MX` / `es-ES` / `es-419` (e.g. mobile carrier
 *      IP geolocating abroad), use `"es"`; otherwise default to `"en"`.
 * 4. Local / no-geo fallback -> honor Spanish browser language, else English.
 */
export function detectLocale(params: {
  cookieLocale?: string | null;
  acceptLanguage?: string | null;
  country?: string | null;
}): Locale {
  if (isLocale(params.cookieLocale)) {
    return params.cookieLocale;
  }

  const primary = parsePrimaryAcceptLanguage(params.acceptLanguage);
  if (primary?.base === "en") {
    return "en";
  }

  const country = params.country?.trim().toUpperCase();
  if (country) {
    if (SPANISH_COUNTRIES.has(country)) {
      return "es";
    }
    if (primary && isLatamOrSpainLanguageTag(primary.tag)) {
      return "es";
    }
    return "en";
  }

  if (primary?.base === "es") {
    return "es";
  }

  return "en";
}
