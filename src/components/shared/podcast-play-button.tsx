"use client";

import { Pause, Play } from "lucide-react";

import { usePodcastAudio } from "@/components/shared/podcast-audio-provider";
import { cn } from "@/lib/utils";
import type { PodcastEpisode } from "@/types/podcast";

type PodcastPlayButtonProps = {
  episode: PodcastEpisode;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClasses = {
  sm: "size-9 [&_svg]:size-3.5",
  md: "size-12 [&_svg]:size-5",
  lg: "size-14 [&_svg]:size-6",
};

export function PodcastPlayButton({
  episode,
  size = "md",
  className,
}: PodcastPlayButtonProps) {
  const { currentEpisodeId, isPlaying, toggleEpisode } = usePodcastAudio();
  const isActive = currentEpisodeId === episode.id && isPlaying;

  return (
    <button
      type="button"
      aria-label={isActive ? `Pause ${episode.title}` : `Play ${episode.title}`}
      onClick={() => toggleEpisode(episode)}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-brand-blue text-primary-foreground transition-transform hover:scale-105",
        sizeClasses[size],
        className,
      )}
    >
      {isActive ? (
        <Pause className="fill-current" />
      ) : (
        <Play className="fill-current" />
      )}
    </button>
  );
}
