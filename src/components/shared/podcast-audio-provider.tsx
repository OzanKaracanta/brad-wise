"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { PodcastEpisode } from "@/types/podcast";

type PodcastAudioContextValue = {
  currentEpisodeId: string | null;
  isPlaying: boolean;
  playEpisode: (episode: PodcastEpisode) => void;
  toggleEpisode: (episode: PodcastEpisode) => void;
};

const PodcastAudioContext = createContext<PodcastAudioContextValue | null>(null);

export function PodcastAudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentEpisodeId, setCurrentEpisodeId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentEpisodeId(null);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audioRef.current = null;
    };
  }, []);

  const playEpisode = useCallback((episode: PodcastEpisode) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (currentEpisodeId !== episode.id) {
      audio.src = episode.audioUrl;
      setCurrentEpisodeId(episode.id);
    }

    void audio.play();
  }, [currentEpisodeId]);

  const toggleEpisode = useCallback(
    (episode: PodcastEpisode) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (currentEpisodeId === episode.id && isPlaying) {
        audio.pause();
        return;
      }

      playEpisode(episode);
    },
    [currentEpisodeId, isPlaying, playEpisode],
  );

  return (
    <PodcastAudioContext.Provider
      value={{ currentEpisodeId, isPlaying, playEpisode, toggleEpisode }}
    >
      {children}
    </PodcastAudioContext.Provider>
  );
}

export function usePodcastAudio() {
  const context = useContext(PodcastAudioContext);
  if (!context) {
    throw new Error("usePodcastAudio must be used within PodcastAudioProvider");
  }
  return context;
}
