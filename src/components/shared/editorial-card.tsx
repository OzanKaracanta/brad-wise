import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type EditorialCardProps = {
  title: string;
  description?: string;
  category?: string;
  meta?: string;
  href?: string;
  image?: string;
  imageAlt?: string;
  variant?: "default" | "featured" | "horizontal";
  className?: string;
};

export function EditorialCard({
  title,
  description,
  category,
  meta,
  href = "#",
  image,
  imageAlt,
  variant = "default",
  className,
}: EditorialCardProps) {
  const isHorizontal = variant === "horizontal";
  const isFeatured = variant === "featured";

  return (
    <Link
      href={href}
      className={cn(
        "editorial-card group flex flex-col",
        isHorizontal && "md:flex-row",
        isFeatured && "md:col-span-2 md:flex-row",
        className
      )}
    >
      {image && (
        <div
          className={cn(
            "relative overflow-hidden bg-muted",
            isHorizontal || isFeatured
              ? "aspect-[16/10] md:aspect-auto md:w-2/5 md:min-h-[220px]"
              : "aspect-[16/10]"
          )}
        >
          <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
            <Image
              src={image}
              alt={imageAlt ?? title}
              fill
              className="object-cover"
              sizes={
                isFeatured
                  ? "(max-width: 768px) 100vw, 50vw"
                  : "(max-width: 768px) 100vw, 33vw"
              }
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent transition-colors duration-300 group-hover:from-surface-elevated group-hover:via-surface-elevated/60" />
        </div>
      )}

      <div
        className={cn(
          "flex flex-1 flex-col justify-between gap-4 p-6 md:p-8",
          (isHorizontal || isFeatured) && "md:py-8"
        )}
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <Badge
                variant="secondary"
                className="border-brand-blue/20 bg-brand-blue-muted text-brand-blue"
              >
                {category}
              </Badge>
            )}
            {meta && (
              <span className="text-xs text-muted-foreground">{meta}</span>
            )}
          </div>
          <h3
            className={cn(
              "font-heading leading-snug text-foreground transition-colors group-hover:text-brand-gold",
              isFeatured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
            )}
          >
            {title}
          </h3>
          {description && (
            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground md:text-base">
              {description}
            </p>
          )}
        </div>

        <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-blue transition-colors group-hover:text-brand-gold">
          Read more
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
