import type { Metadata } from "next";
import { NotFoundContent } from "@/components/pages/NotFoundContent";
import { SiteDocument } from "@/components/layout/SiteDocument";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | EESA",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteDocument locale="en">
      <NotFoundContent />
    </SiteDocument>
  );
}
