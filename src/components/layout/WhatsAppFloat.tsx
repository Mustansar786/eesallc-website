import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-3 text-sm font-semibold text-ink shadow-[0_12px_30px_rgba(11,11,12,0.08)] transition hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
      aria-label="Chat with EESA on WhatsApp"
    >
      <MessageCircle className="h-4 w-4 text-ink" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
