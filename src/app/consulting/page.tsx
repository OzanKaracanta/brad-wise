import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { ConsultingCtaSection } from "@/components/sections/consulting-cta-section";

export const metadata: Metadata = {
  title: "Consulting",
  description: "Work with Brad Wise on dealership culture, leadership coaching, and growth strategy.",
};

export default function ConsultingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Consulting"
        title="Partner with an operator who's been there"
        description="Culture transformation, leadership coaching, growth strategy, and keynotes — tailored to your organization."
      />
      <ConsultingCtaSection />
      <section className="section-padding">
        <div className="container-narrow space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            Placeholder content — consulting packages, case studies, and booking
            information will be added here. Reach out to explore how Brad can
            support your team&apos;s next chapter.
          </p>
        </div>
      </section>
    </>
  );
}
