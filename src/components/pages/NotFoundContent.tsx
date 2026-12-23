"use client";

import Link from "next/link";
import { usePreferences } from "@/components/layout/PreferencesProvider";

export function NotFoundContent() {
  const { messages } = usePreferences();

  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">404</p>
      <h1 className="mt-3 font-heading text-[clamp(32px,5vw,48px)] font-semibold tracking-[-0.04em] text-ink">
        {messages.notFound.title}
      </h1>
      <p className="mt-3 text-[18px] text-ink-secondary">{messages.notFound.copy}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="btn-primary rounded-full px-5 py-2.5 text-sm font-semibold">
          {messages.notFound.home}
        </Link>
        <Link
          href="/contact/"
          className="btn-secondary rounded-full px-5 py-2.5 text-sm font-semibold"
        >
          {messages.notFound.contact}
        </Link>
      </div>
    </section>
  );
}
