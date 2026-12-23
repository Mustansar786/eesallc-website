import { SolutionsIndex } from "@/components/pages/SolutionsIndex";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Digital Transformation & Enterprise Software Solutions",
  description:
    "Outcome-focused solutions from EESA: AI-powered business solutions, enterprise software, SaaS platforms, custom ERP and CRM, Microsoft Dynamics 365 integration, Sage integration, ERPNext integration, Xero integration, workflow automation, cloud platforms, and digital transformation services.",
  path: "/solutions/",
  keywords: [
    "custom ERP CRM",
    "Microsoft Dynamics 365 integration",
    "Sage integration",
    "ERPNext integration",
    "Xero integration",
    "ERP CRM integration",
    "custom middleware integration platform",
    "UAE",
    "Dubai",
  ],
});

export default function SolutionsPage() {
  return <SolutionsIndex />;
}
