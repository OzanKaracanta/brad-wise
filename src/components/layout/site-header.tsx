"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { useContactModal } from "@/components/shared/contact-modal";
import { Button } from "@/components/ui/button";
import { navLinks, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const navCtaClassName =
  "nav-cta-glass h-9 rounded-[6px] px-5 text-sm font-medium tracking-tight hover:text-inherit active:translate-y-0";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openContactModal } = useContactModal();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container-wide flex h-16 items-center justify-between px-5 md:px-8 lg:px-12">
        <Link
          href="/"
          className="group flex flex-col leading-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-heading text-xl tracking-tight text-foreground transition-colors group-hover:text-brand-gold">
            {siteConfig.name}
          </span>
          <span className="mt-0.5 hidden text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:block">
            Operator · Podcaster · Student
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" size="sm" render={<Link href="/library" />}>
            Library
          </Button>
          <Button
            variant="ghost"
            className={navCtaClassName}
            onClick={openContactModal}
          >
            Work With Brad
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted lg:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-border/60 bg-background transition-all duration-300 lg:hidden",
          mobileOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="container-wide flex flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-3 text-base text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
            <Button variant="outline" render={<Link href="/library" />}>
              Success Library
            </Button>
            <Button
              variant="ghost"
              className={cn(navCtaClassName, "h-11 w-full px-6 text-base")}
              onClick={() => {
                setMobileOpen(false);
                openContactModal();
              }}
            >
              Work With Brad
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
