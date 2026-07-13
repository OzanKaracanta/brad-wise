"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { PodcastAudioProvider } from "@/components/shared/podcast-audio-provider";
import { PodcastPlayButton } from "@/components/shared/podcast-play-button";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatEpisodeDate } from "@/lib/podcast";
import { wiseUpPodcast } from "@/lib/site-config";
import type { PodcastEpisode } from "@/types/podcast";

type PodcastPreviewClientProps = {
  episodes: PodcastEpisode[];
};

export function PodcastPreviewClient({ episodes }: PodcastPreviewClientProps) {
  const [featured, ...rest] = episodes;

  if (!featured) return null;

  return (
    <PodcastAudioProvider>
      <section className="section-padding border-b border-border bg-card/20">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Wise Up Podcast"
            title="Conversations that move the needle"
            description="Real talk with operators, leaders, and thinkers — unfiltered insights from the front lines of business and life."
            href="/podcast"
            linkLabel="All episodes"
          />

          <div className="grid gap-6 lg:grid-cols-5">
            <article className="editorial-card group relative overflow-hidden lg:col-span-3 lg:h-full">
              <div className="relative aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto">
                <Image
                  src={featured.imageUrl || wiseUpPodcast.thumbnail}
                  alt={`${wiseUpPodcast.name} — ${featured.title}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <Badge className="mb-3 border-brand-blue/20 bg-brand-blue-muted text-brand-blue">
                    Latest Episode
                  </Badge>
                  <h3 className="font-heading text-2xl text-foreground md:text-3xl">
                    {featured.title}
                  </h3>
                  <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{formatEpisodeDate(featured.publishedAt)}</span>
                    {featured.duration ? (
                      <span className="flex items-center gap-1">
                        <Clock className="size-3.5" />
                        {featured.duration}
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="absolute right-6 top-6">
                  <PodcastPlayButton episode={featured} size="lg" />
                </div>
              </div>
            </article>

            <div className="flex flex-col gap-4 lg:col-span-2">
              {rest.map((episode) => (
                <article
                  key={episode.id}
                  className="editorial-card group flex gap-4 p-4"
                >
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={episode.imageUrl || wiseUpPodcast.thumbnail}
                      alt={`${wiseUpPodcast.name} — ${episode.title}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-background/20 opacity-0 transition-opacity group-hover:opacity-100">
                      <PodcastPlayButton episode={episode} size="sm" />
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
                    <p className="text-xs text-muted-foreground">
                      {formatEpisodeDate(episode.publishedAt)}
                    </p>
                    <h4 className="font-heading text-base leading-snug text-foreground">
                      {episode.title}
                    </h4>
                    {episode.duration ? (
                      <p className="text-xs text-muted-foreground">{episode.duration}</p>
                    ) : null}
                  </div>
                  <PodcastPlayButton episode={episode} size="sm" className="self-center" />
                </article>
              ))}

              <Button variant="outline" className="mt-auto w-full" render={<Link href="/podcast" />}>
                View all episodes
              </Button>
            </div>
          </div>

          <div className="editorial-card mt-10 flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 md:p-8">
            <div className="space-y-2">
              <h3 className="font-heading text-xl text-foreground md:text-2xl">
                Sponsor the Wise Up Podcast
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                Reach operators, leaders, and decision-makers with a brand
                presence on conversations that move the needle.
              </p>
            </div>
            <Button
              size="lg"
              className="h-11 shrink-0 px-6"
              render={<Link href="/contact" />}
            >
              Become a sponsor
              <ArrowRight className="size-4" data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </section>
    </PodcastAudioProvider>
  );
}
