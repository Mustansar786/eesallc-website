import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(3,41,71,0.28)] transition hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      aria-label="Chat with EESA on WhatsApp"
    >
      <MessageCircle className="h-4 w-4 text-teal" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
