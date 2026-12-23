import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { withLocale } from "@/lib/locale-path";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

const lastModified = new Date("2026-12-23");

function entry(
  path: string,
  priority: number,
): MetadataRoute.Sitemap[number] {
  const en = absoluteUrl(path);
  const ar = absoluteUrl(withLocale(path, "ar"));
  return {
    url: en,
    lastModified,
    changeFrequency: "monthly",
    priority,
    alternates: {
      languages: {
        "en-AE": en,
        "ar-AE": ar,
        "x-default": en,
      },
    },
  };
}

function arabicEntry(
  path: string,
  priority: number,
): MetadataRoute.Sitemap[number] {
  const en = absoluteUrl(path);
  const ar = absoluteUrl(withLocale(path, "ar"));
  return {
    url: ar,
    lastModified,
    changeFrequency: "monthly",
    priority,
    alternates: {
      languages: {
        "en-AE": en,
        "ar-AE": ar,
        "x-default": en,
      },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<[string, number]> = [
    ["/", 1],
    ["/services/", 0.9],
    ["/solutions/", 0.9],
    ["/industries/", 0.8],
    ["/about/", 0.7],
    ["/contact/", 0.8],
  ];

  return [
    ...staticRoutes.flatMap(([path, priority]) => [entry(path, priority), arabicEntry(path, priority)]),
    ...services.flatMap((service) => {
      const path = `/services/${service.slug}/`;
      return [entry(path, 0.8), arabicEntry(path, 0.8)];
    }),
  ];
}
