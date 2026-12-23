import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/data/faqs";

export function HomeFaq() {
  return (
    <section className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Straight answers before a first conversation."
          description="Practical notes for UAE, GCC, and international teams considering a software, AI, or cloud engagement."
        />
        <Accordion items={homeFaqs} />
      </div>
      </div>
    </section>
  );
}
