import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { MusicPreviewSection } from "@/components/sections/music-preview-section";

export const metadata: Metadata = {
  title: "Music",
  description: "Explore Brad Wise's music — another creative outlet for expression and reflection.",
};

export default function MusicPage() {
  return (
    <>
      <PageHeader
        eyebrow="Music"
        title="Soundtracks for the journey"
        description="Original music from Brad Wise — written and performed between boardrooms and recording booths."
      />
      <MusicPreviewSection />
    </>
  );
}
