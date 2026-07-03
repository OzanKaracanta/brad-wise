import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";

const benefits = [
  "Dealership culture & team development",
  "Leadership coaching for operators",
  "Growth strategy & performance systems",
  "Keynotes & executive workshops",
];

export function ConsultingCtaSection() {
  return (
    <section className="section-padding border-b border-border">
      <div className="container-wide">
        <div className="editorial-card overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="space-y-8 p-8 md:p-12 lg:p-16">
              <div className="space-y-4">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-gold">
                  Consulting
                </span>
                <h2 className="font-heading text-3xl text-balance md:text-4xl lg:text-5xl">
                  Bring Brad&apos;s operator playbook to your organization
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                  From culture transformation to growth strategy — work directly
                  with an 8-time Dealer of the Year operator who has built,
                  scaled, and sustained excellence for decades.
                </p>
              </div>

              <ul className="space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-blue" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>

              <Button size="lg" className="h-11 px-6" render={<Link href="/consulting" />}>
                Schedule a conversation
                <ArrowRight className="size-4" data-icon="inline-end" />
              </Button>
            </div>

            <div className="relative min-h-[280px] bg-gradient-to-br from-brand-blue-muted via-card to-brand-gold-muted lg:min-h-full">
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="max-w-xs space-y-4 text-center">
                  <p className="font-heading text-6xl text-brand-gold/30">“</p>
                  <p className="font-heading text-xl leading-relaxed text-foreground md:text-2xl">
                    The best investment you can make is in the people who execute
                    your vision every day.
                  </p>
                  <p className="text-sm text-muted-foreground">— Brad Wise</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
