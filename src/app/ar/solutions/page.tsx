import { SolutionsIndex } from "@/components/pages/SolutionsIndex";
import { JsonLd } from "@/components/layout/JsonLd";
import { pageSeo } from "@/lib/page-seo";
import { collectionJsonLd } from "@/lib/route-jsonld";
import { createMetadata } from "@/lib/seo";

const copy = pageSeo.solutions.ar;

export const metadata = createMetadata({
  ...copy,
  path: "/solutions/",
  locale: "ar",
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={collectionJsonLd("ar", "solutions", "/solutions/")} />
      <SolutionsIndex />
    </>
  );
}
