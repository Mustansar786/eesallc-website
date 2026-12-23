import { IndustriesIndex } from "@/components/pages/IndustriesIndex";
import { JsonLd } from "@/components/layout/JsonLd";
import { pageSeo } from "@/lib/page-seo";
import { collectionJsonLd } from "@/lib/route-jsonld";
import { createMetadata } from "@/lib/seo";

const copy = pageSeo.industries.ar;

export const metadata = createMetadata({
  ...copy,
  path: "/industries/",
  locale: "ar",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={collectionJsonLd("ar", "industries", "/industries/")} />
      <IndustriesIndex />
    </>
  );
}
