import { PageHero } from "@/components/pages/PageHero";
import { ContactForm } from "@/components/pages/ContactForm";
import { hasCompanyEmail, mailtoHref, siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact EESA | Software & AI Partner in UAE",
  description:
    "Contact EESA Information Technology LLC by phone or WhatsApp at +971 50 548 3855, or send a project enquiry for software, AI, cloud, and enterprise work.",
  path: "/contact/",
});

export default function ContactPage() {
  const emailHref = mailtoHref();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us the outcome. We will help map the architecture."
        description="Call or WhatsApp the team directly, or prepare a structured enquiry. We work with organisations in the UAE, GCC, and international markets."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="space-y-4">
          <div className="midnight-band rounded-[28px] p-6 text-white">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">Direct lines</p>
            <a href={siteConfig.phoneTel} className="mt-4 block text-2xl font-semibold">
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex rounded-full bg-[linear-gradient(135deg,#16A34A_0%,#25D366_100%)] px-4 py-2 text-sm font-semibold text-white"
            >
              WhatsApp Us
            </a>
            {hasCompanyEmail() && emailHref ? (
              <a href={emailHref} className="mt-4 block text-sm text-white/75">
                {siteConfig.email}
              </a>
            ) : null}
          </div>
          <div className="rounded-[28px] border border-line bg-white p-6">
            <h2 className="text-lg font-semibold text-ink">What happens next</h2>
            <ol className="mt-3 space-y-2 text-sm leading-6 text-ink-secondary">
              <li>01 · We review the outcome and constraints.</li>
              <li>02 · We suggest discovery or a scoped next step.</li>
              <li>03 · Architecture and delivery stay visible throughout.</li>
            </ol>
          </div>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
