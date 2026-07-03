import { siteConfig } from "@/lib/site-config";

export function BrandIntroSection() {
  return (
    <section className="section-padding border-b border-border">
      <div className="container-narrow text-center">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-gold">
          The Brand
        </span>
        <blockquote className="mt-6 space-y-4 font-heading text-2xl leading-relaxed text-balance md:text-3xl lg:text-4xl">
          <p>
            &ldquo;The truth will set you free, but first it will make you
            uncomfortable.
          </p>
          <p>Growth requires honesty.</p>
          <p>Marry the truth and divorce your story.</p>
          <p>
            The answers you need are usually hiding in the places you least want
            to look.&rdquo;
          </p>
        </blockquote>
        <div className="mx-auto mt-8 flex items-center justify-center gap-4">
          <div className="gold-line" />
          <p className="text-sm text-muted-foreground">
            — {siteConfig.name}, {siteConfig.dealership}
          </p>
          <div className="gold-line" />
        </div>
      </div>
    </section>
  );
}
