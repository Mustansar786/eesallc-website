import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/pages/ServiceDetail";
import { JsonLd } from "@/components/layout/JsonLd";
import { getServiceBySlug, services } from "@/data/services";
import { serviceSeo } from "@/lib/page-seo";
import { serviceJsonLd } from "@/lib/route-jsonld";
import { createMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const copy = serviceSeo[slug]?.en;
  if (!copy) {
    return createMetadata({
      title: "Service details for Dubai and UAE teams",
      description:
        "EESA service details for software, AI, cloud, product engineering, enterprise integration, and dedicated teams in Dubai and the UAE.",
      path: `/services/${slug}/`,
      locale: "en",
      index: false,
    });
  }
  return createMetadata({
    ...copy,
    path: `/services/${slug}/`,
    locale: "en",
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const data = serviceJsonLd("en", slug);
  if (!service || !data) notFound();

  return (
    <>
      <JsonLd data={data} />
      <ServiceDetail slug={service.slug} />
    </>
  );
}
