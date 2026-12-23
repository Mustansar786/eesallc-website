"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { Check, Globe } from "lucide-react";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import type { Locale } from "@/i18n/types";
import { switchLocaleHref } from "@/lib/locale-path";
import { cn } from "@/lib/utils";

function subscribe() {
  return () => {};
}

export function LanguageSwitcher({
  compact = false,
  inline = false,
}: {
  compact?: boolean;
  inline?: boolean;
}) {
  const { locale, messages, setLocale } = usePreferences();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 180 });

  useEffect(() => {
    if (!open) return;
    const place = () => {
      const rect = buttonRef.current?.getBoundingClientRect();
      if (!rect) return;
      const width = 188;
      const rtl = document.documentElement.dir === "rtl";
      const left = rtl ? rect.right - width : rect.left;
      setCoords({
        top: rect.bottom + 8,
        left: Math.max(12, Math.min(left, window.innerWidth - width - 12)),
        width,
      });
    };
    place();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (buttonRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  const choose = (next: Locale) => {
    setLocale(next);
    setOpen(false);
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.push(switchLocaleHref(pathname || "/", next, hash));
  };

  if (inline) {
    return (
      <div className="rg-inline" role="group" aria-label={messages.prefs.language}>
        <button
          type="button"
          className={cn(locale === "en" && "is-active")}
          onClick={() => choose("en")}
        >
          English
        </button>
        <button
          type="button"
          className={cn(locale === "ar" && "is-active")}
          onClick={() => choose("ar")}
        >
          العربية
        </button>
      </div>
    );
  }

  return (
    <div className="rg">
      <button
        ref={buttonRef}
        type="button"
        className="rg-btn"
        aria-label={messages.prefs.language}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span>{compact ? (locale === "ar" ? "AR" : "EN") : locale === "ar" ? "AR" : "EN"}</span>
      </button>
      {mounted && open
        ? createPortal(
            <div
              ref={panelRef}
              id={panelId}
              className="rg-panel"
              role="listbox"
              aria-label={messages.prefs.language}
              style={{ top: coords.top, left: coords.left, width: coords.width }}
            >
              <button
                type="button"
                role="option"
                aria-selected={locale === "en"}
                className={cn("rg-option", locale === "en" && "is-active")}
                onClick={() => choose("en")}
              >
                <span>
                  English <span className="rg-code">EN</span>
                </span>
                {locale === "en" ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : null}
              </button>
              <button
                type="button"
                role="option"
                aria-selected={locale === "ar"}
                className={cn("rg-option rg-option-ar", locale === "ar" && "is-active")}
                onClick={() => choose("ar")}
              >
                <span>
                  العربية <span className="rg-code">AR</span>
                </span>
                {locale === "ar" ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : null}
              </button>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
