import type { Locale } from "@/i18n/types";

export function isArabicPath(pathname: string): boolean {
  return pathname === "/ar" || pathname === "/ar/" || pathname.startsWith("/ar/");
}

export function localeFromPath(pathname: string): Locale {
  return isArabicPath(pathname) ? "ar" : "en";
}

export function stripLocalePrefix(pathname: string): string {
  if (!isArabicPath(pathname)) {
    return pathname || "/";
  }
  const stripped = pathname.replace(/^\/ar/, "") || "/";
  return stripped.startsWith("/") ? stripped : `/${stripped}`;
}

export function withLocale(path: string, locale: Locale): string {
  if (!path.startsWith("/")) return path;
  const hashIndex = path.indexOf("#");
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const raw = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const bare = stripLocalePrefix(raw.endsWith("/") || raw === "/" ? raw : `${raw}/`);
  const normalised = bare === "/" ? "/" : bare.endsWith("/") ? bare : `${bare}/`;

  if (locale === "ar") {
    return `${normalised === "/" ? "/ar/" : `/ar${normalised}`}${hash}`;
  }
  return `${normalised}${hash}`;
}

export function switchLocaleHref(pathname: string, nextLocale: Locale, hash = ""): string {
  return `${withLocale(stripLocalePrefix(pathname), nextLocale)}${hash}`;
}
