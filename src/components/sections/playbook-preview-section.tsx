import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { playbookItems } from "@/lib/placeholders";

export function PlaybookPreviewSection() {
  return (
    <section className="section-padding border-b border-border bg-card/20">
      <div className="container-wide">
        <SectionHeader
          eyebrow="The Playbook"
          title="Tools for operators who execute"
          description="Frameworks, worksheets, and actionable playbooks — built from decades of dealership leadership."
          href="/playbook"
          linkLabel="View the playbook"
        />

        <div className="grid gap-4 md:grid-cols-3">
          {playbookItems.map((item) => (
            <Link
              key={item.id}
              href="/playbook"
              className="editorial-card group flex flex-col gap-4 p-6 md:p-8"
            >
              <div className="flex size-10 items-center justify-center rounded-xl border border-brand-gold/20 bg-brand-gold-muted">
                <FileText className="size-5 text-brand-gold" />
              </div>
              <div className="space-y-2">
                <Badge
                  variant="secondary"
                  className="border-brand-blue/20 bg-brand-blue-muted text-brand-blue"
                >
                  {item.type}
                </Badge>
                <h3 className="font-heading text-xl text-foreground transition-colors group-hover:text-brand-gold">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-brand-blue transition-colors group-hover:text-brand-gold">
                Download
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" render={<Link href="/playbook" />}>
            Explore all resources
          </Button>
        </div>
      </div>
    </section>
  );
}
