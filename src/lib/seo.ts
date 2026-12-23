import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/types";
import { withLocale } from "@/lib/locale-path";
import { absoluteUrl } from "@/lib/utils";

export const robotsIndex = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large" as const,
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export const layoutMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.shortName,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.legalName,
  robots: robotsIndex,
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export const siteViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f4f6" },
    { media: "(prefers-color-scheme: dark)", color: "#161618" },
  ],
};

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  locale?: Locale;
  index?: boolean;
};

function pairedUrls(path: string) {
  const enPath = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  const arPath = withLocale(enPath, "ar");
  return {
    en: absoluteUrl(enPath),
    ar: absoluteUrl(arPath),
  };
}

export function createMetadata({
  title,
  description,
  path,
  keywords,
  locale = "en",
  index = true,
}: PageSeo): Metadata {
  const urls = pairedUrls(path);
  const canonical = locale === "ar" ? urls.ar : urls.en;
  const fullTitle = title.includes("| EESA") ? title : `${title} | EESA`;
  const ogLocale = locale === "ar" ? "ar_AE" : "en_AE";
  const ogAlternate = locale === "ar" ? "en_AE" : "ar_AE";

  return {
    title: fullTitle,
    description,
    keywords,
    robots: index ? robotsIndex : { index: false, follow: true },
    alternates: {
      canonical,
      languages: {
        "en-AE": urls.en,
        "ar-AE": urls.ar,
        "x-default": urls.en,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale,
      alternateLocale: [ogAlternate],
      url: canonical,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: locale === "ar" ? "إيسا لتقنية المعلومات" : "EESA Information Technology LLC",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og-image.png"],
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/site.webmanifest",
  };
}

type FaqItem = { q: string; a: string };

type JsonLdInput = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  breadcrumbs?: Array<{ name: string; path: string }>;
  faqs?: FaqItem[];
  service?: {
    name: string;
    description: string;
    slug: string;
  };
};

const ORG_ID = "https://eesallc.com/#organization";
const WEBSITE_ID = "https://eesallc.com/#website";

export function buildJsonLd({
  locale,
  path,
  title,
  description,
  pageType = "WebPage",
  breadcrumbs = [],
  faqs = [],
  service,
}: JsonLdInput) {
  const pageUrl = absoluteUrl(locale === "ar" ? withLocale(path, "ar") : path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      alternateName: ["EESA", "EESA LLC", "إيسا لتقنية المعلومات"],
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: "https://eesallc.com/icon-512.png",
        width: 512,
        height: 512,
      },
      image: "https://eesallc.com/og-image.png",
      telephone: "+971505483855",
      email: siteConfig.email,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: siteConfig.email,
          telephone: "+971505483855",
          availableLanguage: ["English", "Arabic"],
          areaServed: ["AE", "SA", "QA", "KW", "BH", "OM", "Worldwide"],
        },
        {
          "@type": "ContactPoint",
          contactType: "technical support",
          email: siteConfig.supportEmail,
          telephone: "+971505483855",
          availableLanguage: ["English", "Arabic"],
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      areaServed: [
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "Qatar" },
        { "@type": "Country", name: "Kuwait" },
        { "@type": "Country", name: "Bahrain" },
        { "@type": "Country", name: "Oman" },
        "Worldwide",
      ],
      sameAs: ["https://wa.me/971505483855"],
      knowsAbout: [
        "Software development",
        "Web application development",
        "Mobile application development",
        "React",
        "Next.js",
        "Node.js",
        "React Native",
        "Artificial intelligence",
        "AI automation",
        "LLM integration",
        "RAG",
        "Agentic AI",
        "Cloud computing",
        "DevOps",
        "AWS",
        "Docker",
        "Kubernetes",
        "UI/UX product engineering",
        "Enterprise digital transformation",
        "ERP integration",
        "CRM integration",
        "Microsoft Dynamics 365 integration",
        "Sage integration",
        "ERPNext integration",
        "Xero integration",
        "Custom middleware",
        "Third-party API connectivity",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: locale === "ar" ? "خدمات إيسا" : "EESA services",
        itemListElement: [
          "Software Development & Engineering",
          "Artificial Intelligence & Automation",
          "Cloud & DevOps Solutions",
          "UI/UX & Product Engineering",
          "Enterprise Solutions & Digital Transformation",
          "Dedicated Development & Technical Consulting",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: siteConfig.url,
      name: siteConfig.name,
      inLanguage: ["en-AE", "ar-AE"],
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": pageType,
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
    },
  ];

  if (breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(locale === "ar" ? withLocale(crumb.path, "ar") : crumb.path),
      })),
    });
  }

  if (service) {
    graph.push({
      "@type": "Service",
      name: service.name,
      description: service.description,
      url: pageUrl,
      provider: { "@id": ORG_ID },
      areaServed: ["AE", "SA", "QA", "KW", "BH", "OM", "Worldwide"],
      serviceType: service.name,
    });
  }

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
