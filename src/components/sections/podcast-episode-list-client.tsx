"use client";

import Image from "next/image";
import { Clock } from "lucide-react";

import { PodcastAudioProvider } from "@/components/shared/podcast-audio-provider";
import { PodcastPlayButton } from "@/components/shared/podcast-play-button";
import { formatEpisodeDate } from "@/lib/podcast";
import { wiseUpPodcast } from "@/lib/site-config";
import type { PodcastEpisode } from "@/types/podcast";

type PodcastEpisodeListClientProps = {
  episodes: PodcastEpisode[];
};

export function PodcastEpisodeListClient({ episodes }: PodcastEpisodeListClientProps) {
  return (
    <PodcastAudioProvider>
      <section className="section-padding border-b border-border">
        <div className="container-wide">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-brand-gold">
                All Episodes
              </p>
              <h2 className="mt-2 font-heading text-3xl text-foreground md:text-4xl">
                {episodes.length} episodes and counting
              </h2>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {episodes.map((episode, index) => (
              <article
                key={episode.id}
                className="editorial-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5"
              >
                <div className="relative size-24 shrink-0 overflow-hidden rounded-xl sm:size-28">
                  <Image
                    src={episode.imageUrl || wiseUpPodcast.thumbnail}
                    alt={`${wiseUpPodcast.name} — ${episode.title}`}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span>Episode {episodes.length - index}</span>
                    <span>{formatEpisodeDate(episode.publishedAt)}</span>
                    {episode.duration ? (
                      <span className="flex items-center gap-1">
                        <Clock className="size-3.5" />
                        {episode.duration}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-heading text-xl leading-snug text-foreground sm:text-2xl">
                    {episode.title}
                  </h3>
                  {episode.description ? (
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {episode.description}
                    </p>
                  ) : null}
                </div>

                <PodcastPlayButton episode={episode} size="md" className="self-start sm:self-center" />
              </article>
            ))}
          </div>
        </div>
      </section>
    </PodcastAudioProvider>
  );
}
