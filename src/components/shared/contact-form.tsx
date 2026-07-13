"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type ContactFormProps = {
  className?: string;
  idPrefix?: string;
};

export function ContactForm({
  className,
  idPrefix = "contact",
}: ContactFormProps) {
  const id = (name: string) => `${idPrefix}-${name}`;

  return (
    <form
      className={cn("space-y-6", className)}
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor={id("firstName")} className="text-sm font-medium">
            First name
          </label>
          <Input id={id("firstName")} placeholder="Brad" className="h-11" />
        </div>
        <div className="space-y-2">
          <label htmlFor={id("lastName")} className="text-sm font-medium">
            Last name
          </label>
          <Input id={id("lastName")} placeholder="Wise" className="h-11" />
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor={id("email")} className="text-sm font-medium">
          Email
        </label>
        <Input
          id={id("email")}
          type="email"
          placeholder="you@company.com"
          className="h-11"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor={id("message")} className="text-sm font-medium">
          Message
        </label>
        <textarea
          id={id("message")}
          rows={5}
          placeholder="Tell us how we can help..."
          className="flex w-full rounded-lg border border-input bg-background/50 px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </div>
      <Button type="submit" size="lg" className="h-11 px-6">
        Send message
        <ArrowRight className="size-4" data-icon="inline-end" />
      </Button>
    </form>
  );
}
