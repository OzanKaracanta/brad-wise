import { PodcastPreviewClient } from "@/components/sections/podcast-preview-client";
import { getPodcastEpisodes } from "@/lib/podcast";

const PREVIEW_LIMIT = 5;

export async function PodcastPreviewSection() {
  const episodes = await getPodcastEpisodes();

  return <PodcastPreviewClient episodes={episodes.slice(0, PREVIEW_LIMIT)} />;
}
