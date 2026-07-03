import { SectionHeader } from "@/components/shared/section-header";
import { EditorialCard } from "@/components/shared/editorial-card";
import { libraryArticles } from "@/lib/placeholders";

export function LibraryPreviewSection() {
  return (
    <section className="section-padding border-b border-border">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Success Library"
          title="Essays, frameworks & field notes"
          description="Curated insights on leadership, operations, and the pursuit of a life well-lived."
          href="/library"
          linkLabel="Browse the library"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
      </div>
    </section>
  );
}
