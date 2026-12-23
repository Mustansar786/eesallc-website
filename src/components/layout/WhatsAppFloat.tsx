import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#16A34A_0%,#25D366_100%)] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_-8px_rgba(37,211,102,0.6)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      aria-label="Chat with EESA on WhatsApp"
    >
      <MessageCircle className="h-4 w-4 text-white" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
