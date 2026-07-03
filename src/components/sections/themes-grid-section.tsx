import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionHeader } from "@/components/shared/section-header";
import { coreThemes } from "@/lib/placeholders";

export function ThemesGridSection() {
  return (
    <section className="section-padding border-b border-border">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Core Themes"
          title="Ideas that drive everything"
          description="Leadership, mindset, automotive growth, and happiness — the four pillars behind Brad's work as an operator, creator, and teacher."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {coreThemes.map((theme) => (
            <Link
              key={theme.slug}
              href={`/library?theme=${theme.slug}`}
              className="editorial-card group relative overflow-hidden"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  <Image
                    src={theme.image}
                    alt={theme.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent transition-colors duration-300 group-hover:from-surface-elevated group-hover:via-surface-elevated/40" />
              </div>
              <div className="space-y-3 p-6 md:p-8">
                <h3 className="font-heading text-2xl text-foreground transition-colors group-hover:text-brand-gold md:text-3xl">
                  {theme.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  {theme.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-blue transition-colors group-hover:text-brand-gold">
                  Explore theme
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
