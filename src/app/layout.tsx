import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { JsonLd } from "@/components/layout/JsonLd";
import { siteConfig } from "@/config/site";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "EESA Information Technology LLC | Software Development Company in Dubai & UAE",
    template: "%s | EESA Information Technology LLC",
  },
  description: siteConfig.description,
  keywords: [
    "software development Dubai",
    "ERP CRM integration",
    "Microsoft Dynamics 365 integration",
    "Sage integration",
    "ERPNext integration",
    "Xero integration",
    "custom middleware integration platform",
    "UAE",
    "Dubai",
  ],
  alternates: { canonical: "https://eesallc.com/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.legalName,
    title: "EESA Information Technology LLC",
    description: siteConfig.description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EESA Information Technology LLC",
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${interTight.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#f3f4f6] text-ink">
        <JsonLd />
        <Providers>
          <Header />
          <main className="flex-1 pt-[86px]">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
