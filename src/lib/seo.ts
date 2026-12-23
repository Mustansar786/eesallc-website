import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

export function createMetadata({ title, description, path, keywords }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = title.includes("EESA")
    ? title
    : `${title} | EESA Information Technology LLC`;

  return {
    title: fullTitle,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "EESA Information Technology LLC",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}
