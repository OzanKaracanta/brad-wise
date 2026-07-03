"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <div className="editorial-card overflow-hidden p-8 text-center md:p-12 lg:p-16">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-gold">
            Newsletter
          </span>
          <h2 className="mt-4 font-heading text-3xl text-balance md:text-4xl">
            Wise Words — straight to your inbox
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            Weekly insights on leadership, mindset, and building a life of
            purpose. No fluff — just the frameworks that work.
          </p>

          <form
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              type="email"
              placeholder="you@company.com"
              className="h-11 flex-1 border-border bg-background/50"
              aria-label="Email address"
            />
            <Button type="submit" size="lg" className="h-11 shrink-0 px-6">
              Subscribe
              <ArrowRight className="size-4" data-icon="inline-end" />
            </Button>
          </form>

          <p className="mt-4 text-xs text-muted-foreground">
            Join 5,000+ operators and leaders. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
