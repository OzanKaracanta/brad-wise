"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function HeroLeadForm() {
  return (
    <form
      className="hero-lead-form"
      onSubmit={(event) => event.preventDefault()}
    >
      <input
        type="email"
        required
        placeholder="Your email address"
        aria-label="Email address"
        className="hero-lead-input"
      />
      <Button
        type="submit"
        className="hero-lead-submit h-11 shrink-0 rounded-xl px-5 text-sm font-semibold sm:h-12 sm:rounded-full sm:px-6"
      >
        Get Wise Words
        <ArrowRight className="size-4" data-icon="inline-end" />
      </Button>
    </form>
  );
}
