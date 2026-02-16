import type { Metadata } from "next";
import { getAllTags, getContentByTag } from "@/lib/content";
import { ContentCard } from "@/components/site/ContentCard";

export async function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `Tagged: ${tag}`,
    description: `All content tagged with "${tag}".`,
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const items = getContentByTag(tag);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">
        Tagged: <span className="text-muted-foreground">{tag}</span>
      </h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((meta) => (
          <ContentCard key={`${meta.type}-${meta.slug}`} meta={meta} />
        ))}
        {items.length === 0 && (
          <p className="text-sm text-muted-foreground">No content found with this tag.</p>
        )}
      </div>
    </div>
  );
}
