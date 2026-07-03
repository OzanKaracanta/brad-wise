import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — dealer operator, podcaster, musician, and lifelong student of success.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="The operator behind the brand"
        description="Three decades in automotive, eight Dealer of the Year awards, and a relentless commitment to learning, leading, and giving back."
      />
      <section className="section-padding">
        <div className="container-narrow space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            Placeholder content — a full biography, career timeline, and personal
            story will live here. Brad Wise is the operator of Ferman Chevrolet,
            an award-winning dealership group, and the host of the Wise Up Podcast.
          </p>
          <p>
            This page will expand with photography, milestones, and the
            philosophy that drives everything Brad does — from the showroom floor
            to the recording studio.
          </p>
        </div>
      </section>
    </>
  );
}
