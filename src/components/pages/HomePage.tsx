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

export function HomePage() {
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
