import { PodcastEpisodeListClient } from "@/components/sections/podcast-episode-list-client";
import { getPodcastEpisodes } from "@/lib/podcast";

export async function PodcastEpisodeListSection() {
  const episodes = await getPodcastEpisodes();

  return <PodcastEpisodeListClient episodes={episodes} />;
}
