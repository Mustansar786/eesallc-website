"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { withLocale } from "@/lib/locale-path";

type LocaleLinkProps = ComponentProps<typeof Link>;

export function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const { locale } = usePreferences();
  const resolved =
    typeof href === "string" && href.startsWith("/") ? withLocale(href, locale) : href;

  return <Link href={resolved} {...props} />;
}
