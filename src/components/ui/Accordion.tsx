"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { q: string; a: string };

export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="tr-card divide-y divide-[#e6e6ea] overflow-hidden rounded-[22px] bg-white">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start sm:px-6"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span className="font-medium text-ink">{item.q}</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-ink-muted transition-transform",
                  expanded && "rotate-180",
                )}
              />
            </button>
            <p
              className={cn(
                "px-5 pb-5 text-sm leading-7 text-ink-secondary sm:px-6",
                !expanded && "hidden",
              )}
            >
              {item.a}
            </p>
          </div>
        );
      })}
    </div>
  );
}
