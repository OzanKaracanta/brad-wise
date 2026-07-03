import Link from "next/link";
import { Headphones, Play } from "lucide-react";

import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { musicTracks } from "@/lib/placeholders";

export function MusicPreviewSection() {
  return (
    <section className="section-padding border-b border-border bg-card/20">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Music"
          title="Another side of the story"
          description="When Brad isn't operating dealerships or recording podcasts, you'll find him writing and performing music — another creative outlet for expression and reflection."
          href="/music"
          linkLabel="Explore music"
        />

        <div className="editorial-card overflow-hidden">
          <div className="grid lg:grid-cols-5">
            <div className="relative flex items-center justify-center bg-gradient-to-br from-brand-gold-muted via-card to-brand-blue-muted p-12 lg:col-span-2">
              <div className="flex size-32 items-center justify-center rounded-full border border-brand-gold/30 bg-background/50 backdrop-blur-sm">
                <Headphones className="size-12 text-brand-gold" />
              </div>
            </div>

            <div className="divide-y divide-border lg:col-span-3">
              {musicTracks.map((track, index) => (
                <div
                  key={track.id}
                  className="group flex items-center gap-4 p-5 transition-colors hover:bg-surface-elevated md:p-6"
                >
                  <span className="w-6 text-sm text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-muted transition-all hover:border-brand-blue hover:bg-brand-blue-muted"
                    aria-label={`Play ${track.title}`}
                  >
                    <Play className="size-4 text-brand-blue" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-foreground">
                      {track.title}
                    </p>
                    <p className="text-sm text-muted-foreground">{track.album}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {track.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" render={<Link href="/music" />}>
            <Headphones className="size-4" data-icon="inline-start" />
            Listen on streaming platforms
          </Button>
        </div>
      </div>
    </section>
  );
}
