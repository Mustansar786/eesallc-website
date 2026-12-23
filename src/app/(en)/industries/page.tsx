import { IndustriesIndex } from "@/components/pages/IndustriesIndex";
import { JsonLd } from "@/components/layout/JsonLd";
import { pageSeo } from "@/lib/page-seo";
import { collectionJsonLd } from "@/lib/route-jsonld";
import { createMetadata } from "@/lib/seo";

const copy = pageSeo.industries.en;

export const metadata = createMetadata({
  ...copy,
  path: "/industries/",
  locale: "en",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={collectionJsonLd("en", "industries", "/industries/")} />
      <IndustriesIndex />
    </>
  );
}
