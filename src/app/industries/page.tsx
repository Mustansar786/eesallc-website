import { IndustriesIndex } from "@/components/pages/IndustriesIndex";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Industries We Serve in UAE & GCC",
  description:
    "EESA builds software, AI, and enterprise systems for real estate, healthcare, retail, financial services, logistics, hospitality, professional services, and technology companies.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return <IndustriesIndex />;
}
