import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/section";
import { TestimonialsShowcase } from "@/components/home/testimonials-showcase";
import { CTABand } from "@/components/shared/cta";
import { getList } from "@/lib/api";

export const metadata: Metadata = createPageMetadata({
  title: "Testimonials",
  description:
    "What clients say about MBD Solutions and our software delivery.",
  path: "/testimonials",
});

export default async function TestimonialsPage() {
  let items: any[] = [];
  try {
    const res = await getList("testimonials", { limit: "50" });
    items = res.data || [];
  } catch {}

  return (
    <>
      <PageHero
        eyebrow="Social Proof"
        title="Client Testimonials"
        description="Trusted by clinics, gyms, restaurants and businesses across India."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-container px-5 md:px-8">
          <TestimonialsShowcase items={items} />
        </div>
      </section>
      <CTABand />
    </>
  );
}
