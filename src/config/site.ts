/**
 * Central site configuration for EESA Information Technology LLC.
 *
 * COMPANY_EMAIL
 * -------------
 * Official email was not provided at launch. Leave this as an empty string
 * until the owner supplies a verified address. UI that shows email (header,
 * footer, contact page, enquiry fallbacks) renders ONLY when this value is
 * non-empty. Do not invent or guess an address.
 *
 * NEXT_PUBLIC_CONTACT_ENDPOINT
 * ----------------------------
 * Optional HTTPS endpoint that accepts a JSON POST of the contact enquiry.
 * Leave unset for the default WhatsApp / copy-summary flow. When set, the
 * contact form will also POST the enquiry payload to this URL.
 *
 * Example:
 *   NEXT_PUBLIC_CONTACT_ENDPOINT=https://api.example.com/eesa/enquiry
 */

export const COMPANY_EMAIL = "";

export const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() ?? "";

export const siteConfig = {
  name: "EESA Information Technology LLC",
  shortName: "EESA",
  legalName: "EESA Information Technology LLC",
  url: "https://eesallc.com",
  locale: "en_AE",
  tagline: "Engineering the Future of Digital Business.",
  description:
    "EESA Information Technology LLC is a software development and AI company serving the UAE, GCC, and international clients. Custom software, AI automation, cloud, and enterprise solutions.",
  phoneDisplay: "+971 50 548 3855",
  phoneTel: "tel:+971505483855",
  phoneE164: "+971505483855",
  whatsappUrl: "https://wa.me/971505483855",
  email: COMPANY_EMAIL,
  contactEndpoint: CONTACT_ENDPOINT,
  copyrightYear: 2026,
} as const;

export function hasCompanyEmail(): boolean {
  return COMPANY_EMAIL.trim().length > 0;
}

export function mailtoHref(): string | null {
  return hasCompanyEmail() ? `mailto:${COMPANY_EMAIL.trim()}` : null;
}
