import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("section-padding border-b border-border pb-16", className)}>
      <div className="container-wide space-y-4">
        {eyebrow && (
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-gold">
            {eyebrow}
          </span>
        )}
        <h1 className="max-w-3xl text-4xl font-normal text-balance md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        {action && <div className="pt-2">{action}</div>}
      </div>
    </div>
  );
}
