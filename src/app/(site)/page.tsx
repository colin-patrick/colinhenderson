import { getAllContent, getFeaturedContent } from "@/lib/content";
import { ContentCard } from "@/components/site/ContentCard";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  const featured = getFeaturedContent();
  const all = getAllContent();

  return (
    <div className="space-y-8">
      {featured.length > 0 && (
        <section>
          <h2 className="text-sm font-medium text-muted-foreground mb-4">Featured</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((meta) => (
              <ContentCard key={`${meta.type}-${meta.slug}`} meta={meta} />
            ))}
          </div>
        </section>
      )}

      <Separator />

      <section>
        <h2 className="text-sm font-medium text-muted-foreground mb-4">Recent</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {all.map((meta) => (
            <ContentCard key={`${meta.type}-${meta.slug}`} meta={meta} />
          ))}
        </div>
      </section>
    </div>
  );
}
