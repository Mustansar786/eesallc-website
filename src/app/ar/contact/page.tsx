import { ContactContent } from "@/components/pages/ContactContent";
import { JsonLd } from "@/components/layout/JsonLd";
import { pageSeo } from "@/lib/page-seo";
import { simplePageJsonLd } from "@/lib/route-jsonld";
import { createMetadata } from "@/lib/seo";

const copy = pageSeo.contact.ar;

export const metadata = createMetadata({
  ...copy,
  path: "/contact/",
  locale: "ar",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={simplePageJsonLd("ar", "contact", "/contact/")} />
      <ContactContent />
    </>
  );
}
