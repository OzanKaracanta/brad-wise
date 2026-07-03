import { siteConfig } from "@/lib/site-config";

export function BrandIntroSection() {
  return (
    <section className="section-padding border-b border-border">
      <div className="mx-auto w-full max-w-2xl text-center">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-gold">
          The Brand
        </span>

        <blockquote className="mt-8 font-heading text-[1.65rem] leading-[1.35] tracking-tight md:text-3xl md:leading-[1.3] lg:text-[2.35rem] lg:leading-[1.28]">
          <p>
            &ldquo;The truth will set you free, but first it will make you
            uncomfortable. Growth requires honesty. Marry the truth and divorce
            your story. The answers you need are usually hiding in the places
            you least want to look.&rdquo;
          </p>
        </blockquote>

        <footer className="mt-8 flex items-center justify-center gap-3">
          <span
            className="h-px w-8 shrink-0 bg-brand-gold/50"
            aria-hidden
          />
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand-gold">
            {siteConfig.name} · {siteConfig.dealership}
          </p>
          <span
            className="h-px w-8 shrink-0 bg-brand-gold/50"
            aria-hidden
          />
        </footer>
      </div>
    </section>
  );
}
