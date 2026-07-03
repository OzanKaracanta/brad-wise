import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { EditorialCard } from "@/components/shared/editorial-card";
import { libraryArticles } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Success Library",
  description: "Essays, frameworks, and field notes on leadership, mindset, and automotive growth.",
};

export default function LibraryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Success Library"
        title="Ideas worth returning to"
        description="Curated writing on the themes that matter — leadership, mindset, growth, and happiness."
      />
      <section className="section-padding">
        <div className="container-wide grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {libraryArticles.map((article) => (
            <EditorialCard
              key={article.id}
              title={article.title}
              description={article.excerpt}
              category={article.category}
              meta={article.readTime}
              image={article.image}
              href="/library"
            />
          ))}
        </div>
      </section>
    </>
  );
}
