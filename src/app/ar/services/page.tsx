import { ServicesIndex } from "@/components/pages/ServicesIndex";
import { JsonLd } from "@/components/layout/JsonLd";
import { pageSeo } from "@/lib/page-seo";
import { collectionJsonLd } from "@/lib/route-jsonld";
import { createMetadata } from "@/lib/seo";

const copy = pageSeo.services.ar;

export const metadata = createMetadata({
  ...copy,
  path: "/services/",
  locale: "ar",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={collectionJsonLd("ar", "services", "/services/")} />
      <ServicesIndex />
    </>
  );
}
