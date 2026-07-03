import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { PlaybookPreviewSection } from "@/components/sections/playbook-preview-section";

export const metadata: Metadata = {
  title: "The Playbook",
  description: "Frameworks, worksheets, and actionable playbooks for operators and leaders.",
};

export default function PlaybookPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Playbook"
        title="Tools built in the field"
        description="Downloadable resources distilled from decades of dealership leadership and operational excellence."
      />
      <PlaybookPreviewSection />
    </>
  );
}
