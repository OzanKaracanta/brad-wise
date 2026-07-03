import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Mic2,
  Play,
} from "lucide-react";

import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Button } from "@/components/ui/button";
import { siteConfig, wiseUpPodcast } from "@/lib/site-config";

const credibilityBadges = [
  {
    icon: Building2,
    label: `Operator of ${siteConfig.dealership}`,
  },
  {
    icon: Award,
    label: "8x Chevrolet Dealer of the Year",
  },
  {
    icon: Mic2,
    label: `Host of ${wiseUpPodcast.name}`,
  },
] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div
        className="pointer-events-none absolute -right-32 top-1/4 size-[480px] rounded-full bg-brand-gold/5 blur-3xl"
        aria-hidden
      />

      <div className="container-wide section-padding !pb-20 !pt-14 md:!pb-28 md:!pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* Left — Portrait */}
          <ScrollReveal direction="left" className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="hero-portrait-frame">
              <div className="hero-portrait-inner aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5]">
                <Image
                  src="/images/brad-wise-portrait.png"
                  alt="Brad Wise"
                  fill
                  priority
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 90vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
              </div>
            </div>
          </ScrollReveal>

          {/* Right — Content */}
          <div className="flex flex-col justify-center space-y-8 lg:space-y-10">
            <ScrollReveal delay={100}>
              <p className="hero-eyebrow">The Brad Wise Hub</p>
            </ScrollReveal>

            <ScrollReveal delay={180}>
              <div className="space-y-5">
                <h1 className="text-5xl font-normal leading-[0.95] tracking-tight text-foreground md:text-6xl lg:text-7xl xl:text-8xl">
                  Brad Wise
                </h1>
                <p className="hero-descriptor max-w-xl">
                  Dealer Operator • Podcaster • Musician • Lifelong Student of
                  Success
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={260}>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed">
                Helping people build better careers, stronger businesses, and
                more meaningful lives through leadership, mindset, and
                continuous growth.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={340}>
              <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {credibilityBadges.map(({ icon: Icon, label }) => (
                  <li key={label}>
                    <span className="credibility-badge">
                      <Icon className="size-4 shrink-0 text-brand-blue" />
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={420}>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  size="lg"
                  className="h-12 px-6 text-base"
                  render={<Link href="/podcast" />}
                >
                  <Play className="size-4 fill-current" data-icon="inline-start" />
                  Listen to the Podcast
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 border-border bg-transparent px-6 text-base hover:border-brand-blue/40 hover:bg-brand-blue-muted/30"
                  render={<Link href="/library" />}
                >
                  Explore Success Resources
                  <ArrowRight className="size-4" data-icon="inline-end" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="h-12 px-6 text-base"
                  render={<Link href="/consulting" />}
                >
                  Work With Brad
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
