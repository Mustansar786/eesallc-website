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
  const copy = serviceSeo[slug]?.ar;
  if (!copy) {
    return createMetadata({
      title: "تفاصيل خدمة إيسا لفرق دبي والإمارات",
      description:
        "تفاصيل خدمات إيسا للبرمجيات والذكاء الاصطناعي والسحابة وهندسة المنتج وتكامل المؤسسات والفرق المخصصة في دبي والإمارات.",
      path: `/services/${slug}/`,
      locale: "ar",
      index: false,
    });
  }
  return createMetadata({
    ...copy,
    path: `/services/${slug}/`,
    locale: "ar",
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const data = serviceJsonLd("ar", slug);
  if (!service || !data) notFound();

  return (
    <>
      <JsonLd data={data} />
      <ServiceDetail slug={service.slug} />
    </>
  );
}
