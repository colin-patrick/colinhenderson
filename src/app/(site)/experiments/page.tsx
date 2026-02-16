import { Suspense } from "react";
import { getAllContent, getAllTags } from "@/lib/content";
import { ContentCard } from "@/components/site/ContentCard";
import { ContentFilter } from "@/components/site/ContentFilter";

export const metadata = { title: "Experiments" };

function ExperimentsList({ tag }: { tag?: string }) {
  const allTags = getAllTags();
  let experiments = getAllContent().filter((m) => m.type === "experiment");
  if (tag) {
    experiments = experiments.filter((m) => m.tags.includes(tag));
  }

  return (
    <div className="space-y-6">
      <ContentFilter tags={allTags} />
      <div className="grid gap-4 sm:grid-cols-2">
        {experiments.map((meta) => (
          <ContentCard key={meta.slug} meta={meta} />
        ))}
        {experiments.length === 0 && (
          <p className="text-sm text-muted-foreground">No experiments found.</p>
        )}
      </div>
    </div>
  );
}

export default async function ExperimentsPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Experiments</h1>
      <Suspense>
        <ExperimentsList tag={tag} />
      </Suspense>
    </div>
  );
}
