import { Suspense } from "react";
import { getAllContent, getAllTags } from "@/lib/content";
import { ContentCard } from "@/components/site/ContentCard";
import { ContentFilter } from "@/components/site/ContentFilter";

export const metadata = { title: "Writing" };

function WritingList({ tag }: { tag?: string }) {
  const allTags = getAllTags();
  let articles = getAllContent().filter((m) => m.type === "writing");
  if (tag) {
    articles = articles.filter((m) => m.tags.includes(tag));
  }

  return (
    <div className="space-y-6">
      <ContentFilter tags={allTags} />
      <div className="grid gap-4 sm:grid-cols-2">
        {articles.map((meta) => (
          <ContentCard key={meta.slug} meta={meta} />
        ))}
        {articles.length === 0 && (
          <p className="text-sm text-muted-foreground">No articles found.</p>
        )}
      </div>
    </div>
  );
}

export default async function WritingPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Writing</h1>
      <Suspense>
        <WritingList tag={tag} />
      </Suspense>
    </div>
  );
}
