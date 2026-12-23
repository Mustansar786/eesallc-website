import { AboutContent } from "@/components/pages/AboutContent";
import { JsonLd } from "@/components/layout/JsonLd";
import { pageSeo } from "@/lib/page-seo";
import { simplePageJsonLd } from "@/lib/route-jsonld";
import { createMetadata } from "@/lib/seo";

const copy = pageSeo.about.ar;

export const metadata = createMetadata({
  ...copy,
  path: "/about/",
  locale: "ar",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={simplePageJsonLd("ar", "about", "/about/")} />
      <AboutContent />
    </>
  );
}
