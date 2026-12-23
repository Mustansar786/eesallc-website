import { ContactContent } from "@/components/pages/ContactContent";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact EESA | Software & AI Partner in UAE",
  description:
    "Contact EESA Information Technology LLC by email at info@eesallc.com or support@eesallc.com, by phone or WhatsApp at +971 50 548 3855, or send a project enquiry.",
  path: "/contact/",
});

export default function ContactPage() {
  return <ContactContent />;
}
