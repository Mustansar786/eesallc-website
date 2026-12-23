import { ServicesIndex } from "@/components/pages/ServicesIndex";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Software, AI, Cloud & Enterprise Services",
  description:
    "Explore EESA services: custom software development, AI automation solutions, cloud and DevOps, UI/UX product engineering, enterprise software, and dedicated development teams in the UAE and GCC.",
  path: "/services/",
});

export default function ServicesPage() {
  return <ServicesIndex />;
}
