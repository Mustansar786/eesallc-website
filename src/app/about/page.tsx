import { AboutContent } from "@/components/pages/AboutContent";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About EESA Information Technology LLC",
  description:
    "Learn how EESA Information Technology LLC approaches software engineering, AI, cloud, and enterprise delivery for organisations in the UAE, GCC, and international markets.",
  path: "/about/",
});

export default function AboutPage() {
  return <AboutContent />;
}
