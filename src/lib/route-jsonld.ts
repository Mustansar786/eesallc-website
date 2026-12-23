import type { Locale } from "@/i18n/types";
import { localizeHomeFaqs, localizeService, localizeSolutionFaqs } from "@/i18n/content";
import { getServiceBySlug } from "@/data/services";
import { pageSeo, serviceSeo } from "@/lib/page-seo";
import { buildJsonLd } from "@/lib/seo";

const crumbs = {
  en: {
    home: "Home",
    services: "Services",
    solutions: "Solutions",
    industries: "Industries",
    about: "About",
    contact: "Contact",
  },
  ar: {
    home: "الرئيسية",
    services: "الخدمات",
    solutions: "الحلول",
    industries: "القطاعات",
    about: "من نحن",
    contact: "تواصل",
  },
} as const;

export function homeJsonLd(locale: Locale) {
  const copy = pageSeo.home[locale];
  return buildJsonLd({
    locale,
    path: "/",
    title: copy.title,
    description: copy.description,
    faqs: localizeHomeFaqs(locale),
  });
}

export function collectionJsonLd(
  locale: Locale,
  key: "services" | "solutions" | "industries",
  path: string,
) {
  const copy = pageSeo[key][locale];
  return buildJsonLd({
    locale,
    path,
    title: copy.title,
    description: copy.description,
    pageType: "CollectionPage",
    breadcrumbs: [
      { name: crumbs[locale].home, path: "/" },
      { name: crumbs[locale][key], path },
    ],
    faqs: key === "solutions" ? localizeSolutionFaqs(locale) : [],
  });
}

export function simplePageJsonLd(
  locale: Locale,
  key: "about" | "contact",
  path: string,
) {
  const copy = pageSeo[key][locale];
  return buildJsonLd({
    locale,
    path,
    title: copy.title,
    description: copy.description,
    pageType: key === "about" ? "AboutPage" : "ContactPage",
    breadcrumbs: [
      { name: crumbs[locale].home, path: "/" },
      { name: crumbs[locale][key], path },
    ],
  });
}

export function serviceJsonLd(locale: Locale, slug: string) {
  const service = getServiceBySlug(slug);
  const copy = serviceSeo[slug]?.[locale];
  if (!service || !copy) return null;
  const localized = localizeService(service, locale);
  return buildJsonLd({
    locale,
    path: `/services/${slug}/`,
    title: copy.title,
    description: copy.description,
    breadcrumbs: [
      { name: crumbs[locale].home, path: "/" },
      { name: crumbs[locale].services, path: "/services/" },
      { name: localized.title, path: `/services/${slug}/` },
    ],
    faqs: localized.faqs,
    service: {
      name: localized.title,
      description: localized.summary,
      slug,
    },
  });
}
