import { HomePage } from "@/components/pages/HomePage";
import { JsonLd } from "@/components/layout/JsonLd";
import { pageSeo } from "@/lib/page-seo";
import { homeJsonLd } from "@/lib/route-jsonld";
import { createMetadata } from "@/lib/seo";

const copy = pageSeo.home.ar;

export const metadata = createMetadata({
  ...copy,
  path: "/",
  locale: "ar",
});

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd("ar")} />
      <HomePage />
    </>
  );
}
