import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/section";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { CTABand } from "@/components/shared/cta";
import { getList } from "@/lib/api";

export const metadata: Metadata = createPageMetadata({
  title: "FAQs",
  description:
    "Answers about pricing, delivery timelines, support and custom software development from MBD Solutions.",
  path: "/faqs",
});

export default async function FaqsPage() {
  let faqs: any[] = [];
  try {
    const res = await getList("faqs", { limit: "50" });
    faqs = res.data || [];
  } catch {}

  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Frequently Asked Questions"
        description="Quick answers to common questions about our services, pricing and delivery."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-container px-5 md:px-8">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
      <CTABand />
    </>
  );
}
