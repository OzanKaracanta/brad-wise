"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";

import { HeroLeadForm } from "@/components/sections/hero-lead-form";
import { useContactModal } from "@/components/shared/contact-modal";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Button } from "@/components/ui/button";
import { siteConfig, wiseUpPodcast } from "@/lib/site-config";

const proofPoints = [
  "8× Chevrolet Dealer of the Year",
  siteConfig.dealership,
  wiseUpPodcast.name,
] as const;

export function HeroSection() {
  const { openContactModal } = useContactModal();

  return (
    <section className="relative min-h-[min(92svh,920px)] overflow-hidden border-b border-border">
      {/* Full-bleed portrait */}
      <div className="absolute inset-0 lg:right-auto lg:w-[58%]">
        <Image
          src="/images/brad-wise-portrait.png"
          alt="Brad Wise"
          fill
          priority
          className="object-cover object-[center_15%] sm:object-[center_20%] lg:object-[center_18%]"
          sizes="(max-width: 1024px) 100vw, 58vw"
        />
        {/* Mobile: lift content with bottom fade */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/20 lg:hidden"
          aria-hidden
        />
        {/* Desktop: blend portrait into content panel */}
        <div
          className="absolute inset-0 hidden bg-gradient-to-r from-transparent via-background/30 to-background lg:block"
          aria-hidden
        />
        <div
          className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-r from-transparent to-background lg:block"
          aria-hidden
        />
      </div>

      {/* Ambient glow on content side */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(ellipse_at_70%_40%,oklch(0.58_0.14_250_/_14%),transparent_65%)] lg:block"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 size-[420px] rounded-full bg-brand-gold/5 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[min(92svh,920px)] w-full max-w-7xl items-end px-5 pb-12 pt-28 md:px-8 md:pb-16 md:pt-32 lg:items-center lg:px-12 lg:pb-20 lg:pt-20">
        <div className="ml-auto w-full max-w-xl lg:max-w-[28rem] xl:max-w-xl">
          <ScrollReveal>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-brand-gold">
              The Brad Wise Hub
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="mt-5 font-heading text-[2.6rem] leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[3.4rem] xl:text-6xl">
              Truth over comfort.
              <span className="mt-1 block text-brand-gold/90">
                Growth over ego.
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={180}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/80 md:text-lg">
              Helping people build better careers, stronger businesses, and more
              meaningful lives — through leadership, mindset, and continuous
              growth.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={240}>
            <ul className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
              {proofPoints.map((point, index) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm text-muted-foreground"
                >
                  {index > 0 && (
                    <span
                      className="size-1 rounded-full bg-brand-gold/60"
                      aria-hidden
                    />
                  )}
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={320}>
            <div className="mt-8 space-y-4">
              <HeroLeadForm />
              <p className="text-xs text-muted-foreground">
                Weekly insights for operators and leaders. Free — unsubscribe
                anytime.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                className="h-11 rounded-full px-5 text-sm sm:h-12 sm:px-6 sm:text-base"
                render={<Link href="/podcast" />}
              >
                <Play className="size-4 fill-current" data-icon="inline-start" />
                Listen to Wise Up
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-11 rounded-full border-border/80 bg-background/40 px-5 text-sm backdrop-blur-sm hover:border-brand-gold/40 hover:bg-brand-gold-muted/30 sm:h-12 sm:px-6 sm:text-base"
                onClick={openContactModal}
              >
                Work With Brad
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
