import type { MetadataRoute } from "next";
import { services } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://eesallc.com";
  const staticRoutes = ["/", "/services/", "/solutions/", "/industries/", "/about/", "/contact/"];

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path === "/" ? "/" : path}`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...services.map((service) => ({
      url: `${base}/services/${service.slug}/`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
