import { PageHero } from "@/components/pages/PageHero";
import { ContactForm } from "@/components/pages/ContactForm";
import { mailtoHref, siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact EESA | Software & AI Partner in UAE",
  description:
    "Contact EESA Information Technology LLC by email at info@eesallc.com or support@eesallc.com, by phone or WhatsApp at +971 50 548 3855, or send a project enquiry.",
  path: "/contact/",
});

export default function ContactPage() {
  const infoHref = mailtoHref(siteConfig.email);
  const supportHref = mailtoHref(siteConfig.supportEmail);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us the outcome. We will help map the architecture."
        description="Email, call, or WhatsApp the team directly, or prepare a structured enquiry. We work with organisations in the UAE, GCC, and international markets."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="space-y-4">
          <a
            href={infoHref ?? "mailto:info@eesallc.com"}
            className="block rounded-[22px] border border-line bg-white p-5 transition hover:bg-mist"
          >
            <p className="text-[13px] font-medium text-ink-muted">General inquiries</p>
            <p className="mt-2 text-lg font-semibold text-ink">{siteConfig.email}</p>
          </a>
          <a
            href={supportHref ?? "mailto:support@eesallc.com"}
            className="block rounded-[22px] border border-line bg-white p-5 transition hover:bg-mist"
          >
            <p className="text-[13px] font-medium text-ink-muted">Technical support</p>
            <p className="mt-2 text-lg font-semibold text-ink">{siteConfig.supportEmail}</p>
          </a>
          <a
            href={siteConfig.phoneTel}
            className="block rounded-[22px] border border-line bg-white p-5 transition hover:bg-mist"
          >
            <p className="text-[13px] font-medium text-ink-muted">Phone</p>
            <p className="mt-2 text-lg font-semibold text-ink">{siteConfig.phoneDisplay}</p>
          </a>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-[22px] border border-line bg-white p-5 transition hover:bg-mist"
          >
            <p className="text-[13px] font-medium text-ink-muted">WhatsApp</p>
            <p className="mt-2 text-lg font-semibold text-ink">{siteConfig.phoneDisplay}</p>
          </a>
          <div className="rounded-[22px] border border-line bg-mist p-5">
            <h2 className="text-lg font-semibold text-ink">What happens next</h2>
            <ol className="mt-3 space-y-2 text-sm leading-6 text-ink-secondary">
              <li>01 · We review the outcome and constraints.</li>
              <li>02 · We suggest discovery or a scoped next step.</li>
              <li>03 · Architecture and delivery stay visible throughout.</li>
            </ol>
            <p className="mt-4 text-xs text-ink-muted">{siteConfig.legalName}</p>
          </div>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
