import { ServicesIndex } from "@/components/pages/ServicesIndex";
import { JsonLd } from "@/components/layout/JsonLd";
import { pageSeo } from "@/lib/page-seo";
import { collectionJsonLd } from "@/lib/route-jsonld";
import { createMetadata } from "@/lib/seo";

const copy = pageSeo.services.en;

export const metadata = createMetadata({
  ...copy,
  path: "/services/",
  locale: "en",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={collectionJsonLd("en", "services", "/services/")} />
      <ServicesIndex />
    </>
  );
}
