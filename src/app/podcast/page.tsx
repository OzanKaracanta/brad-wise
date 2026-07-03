import type { Metadata } from "next";
import { Podcast } from "lucide-react";

import { PodcastEpisodeListSection } from "@/components/sections/podcast-episode-list-section";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { wiseUpPodcast } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Podcast",
  description: "Wise Up Podcast — conversations on leadership, mindset, and success with Brad Wise.",
};

export default function PodcastPage() {
  return (
    <>
      <PageHeader
        eyebrow="Wise Up Podcast"
        title="Real conversations. Real results."
        description="Unfiltered insights from operators, leaders, and thinkers — hosted by Brad Wise."
        action={
          <Button
            size="lg"
            className="h-12 px-6"
            render={
              <a
                href={wiseUpPodcast.applePodcastsUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <Podcast className="size-4" data-icon="inline-start" />
            Follow Wise Up Podcast
          </Button>
        }
      />
      <PodcastEpisodeListSection />
    </>
  );
}
