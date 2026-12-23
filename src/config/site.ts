/**
 * Central site configuration for EESA Information Technology LLC.
 *
 * NEXT_PUBLIC_CONTACT_ENDPOINT
 * ----------------------------
 * Optional HTTPS endpoint that accepts a JSON POST of the contact enquiry.
 * Leave unset for the default mailto / WhatsApp flow. When set, the
 * contact form will also POST the enquiry payload to this URL.
 *
 * Example:
 *   NEXT_PUBLIC_CONTACT_ENDPOINT=https://api.example.com/eesa/enquiry
 */

export const COMPANY_EMAIL = "info@eesallc.com";
export const SUPPORT_EMAIL = "support@eesallc.com";

export const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() ?? "";

export const siteConfig = {
  name: "EESA Information Technology LLC",
  shortName: "EESA",
  legalName: "E E S A INFORMATION TECHNOLOGY L.L.C S.O.C",
  url: "https://eesallc.com",
  locale: "en_AE",
  tagline: "Engineering the Future of Digital Business.",
  description:
    "EESA Information Technology LLC is a software development and AI company serving the UAE, GCC, and international clients. Custom software, AI automation, cloud, enterprise solutions, and ERP CRM integration services for Microsoft Dynamics 365, Sage, ERPNext, and Xero.",
  phoneDisplay: "+971 50 548 3855",
  phoneTel: "tel:+971505483855",
  phoneE164: "+971505483855",
  whatsappUrl: "https://wa.me/971505483855",
  email: COMPANY_EMAIL,
  supportEmail: SUPPORT_EMAIL,
  contactEndpoint: CONTACT_ENDPOINT,
  copyrightYear: 2026,
} as const;

export function hasCompanyEmail(): boolean {
  return COMPANY_EMAIL.trim().length > 0;
}

export function mailtoHref(address: string = COMPANY_EMAIL): string | null {
  const value = address.trim();
  return value.length > 0 ? `mailto:${value}` : null;
}

export function enquiryMailto(subject: string, body: string): string {
  return `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
