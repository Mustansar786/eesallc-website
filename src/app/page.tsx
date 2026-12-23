import { Hero } from "@/components/home/Hero";
import { TechMarquee } from "@/components/home/TechMarquee";
import { Capabilities } from "@/components/home/Capabilities";
import { StackedServices } from "@/components/home/StackedServices";
import { DepartmentDesktopShowcase } from "@/components/home/DepartmentDesktopShowcase";
import { AiSpotlight } from "@/components/home/AiSpotlight";
import { EnterpriseMatrix } from "@/components/home/EnterpriseMatrix";
import { Approach } from "@/components/home/Approach";
import { IndustriesGrid } from "@/components/home/IndustriesGrid";
import { WhyEesa } from "@/components/home/WhyEesa";
import { TechStack } from "@/components/home/TechStack";
import { Blueprints } from "@/components/home/Blueprints";
import { HomeFaq } from "@/components/home/HomeFaq";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Software Development Company in Dubai & UAE",
  description:
    "EESA Information Technology LLC is an AI development company in the UAE delivering custom software development, enterprise software solutions, AI automation, SaaS development, and ERP CRM integration services for Microsoft Dynamics 365, Sage, ERPNext, and Xero.",
  path: "/",
  keywords: [
    "ERP CRM integration",
    "Microsoft Dynamics 365 integration",
    "Sage integration",
    "ERPNext integration",
    "Xero integration",
    "custom middleware integration platform",
    "UAE",
    "Dubai",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <Capabilities />
      <StackedServices />
      <DepartmentDesktopShowcase />
      <AiSpotlight />
      <EnterpriseMatrix />
      <Approach />
      <IndustriesGrid />
      <WhyEesa />
      <TechStack />
      <Blueprints />
      <HomeFaq />
    </>
  );
}
