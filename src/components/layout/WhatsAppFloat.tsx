"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { getExtra } from "@/i18n/extra";
import { siteConfig } from "@/config/site";

export function WhatsAppFloat() {
  const pathname = usePathname();
  const { locale } = usePreferences();
  const extra = getExtra(locale);
  if (pathname.startsWith("/contact")) return null;

  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 end-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-[#25d366] shadow-[0_12px_30px_rgba(11,11,12,0.08)] transition hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
      aria-label={extra.whatsappAria}
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  );
}
