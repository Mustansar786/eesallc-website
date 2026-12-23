import { AboutContent } from "@/components/pages/AboutContent";
import { JsonLd } from "@/components/layout/JsonLd";
import { pageSeo } from "@/lib/page-seo";
import { simplePageJsonLd } from "@/lib/route-jsonld";
import { createMetadata } from "@/lib/seo";

const copy = pageSeo.about.en;

export const metadata = createMetadata({
  ...copy,
  path: "/about/",
  locale: "en",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={simplePageJsonLd("en", "about", "/about/")} />
      <AboutContent />
    </>
  );
}
