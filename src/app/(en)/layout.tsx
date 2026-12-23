import type { Metadata } from "next";
import { SiteDocument } from "@/components/layout/SiteDocument";
import { layoutMetadata, siteViewport } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = layoutMetadata;
export const viewport = siteViewport;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
