import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/pages/ServiceDetail";
import { getServiceBySlug, services } from "@/data/services";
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
  const service = getServiceBySlug(slug);
  if (!service) {
    return createMetadata({
      title: "Service",
      description: "EESA service details.",
      path: `/services/${slug}/`,
    });
  }
  return createMetadata({
    title: `${service.title} in UAE`,
    description: `${service.summary} Delivered by EESA Information Technology LLC for UAE, GCC, and international clients.`,
    path: `/services/${service.slug}/`,
    keywords:
      service.slug === "enterprise-solutions"
        ? [
            "ERP CRM integration",
            "Microsoft Dynamics 365 integration",
            "Sage integration",
            "ERPNext integration",
            "Xero integration",
            "custom middleware integration platform",
            "UAE",
            "Dubai",
          ]
        : undefined,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return <ServiceDetail slug={service.slug} />;
}
