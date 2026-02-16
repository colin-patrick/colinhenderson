import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllContent, getContentBySlug } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { MdxRenderer } from "@/components/site/MdxRenderer";

export async function generateStaticParams() {
  return getAllContent()
    .filter((m) => m.type === "writing")
    .map((m) => ({ slug: m.slug! }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getContentBySlug("writing", slug);
  if (!data) return {};
  return {
    title: data.meta.title,
    description: data.meta.description,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getContentBySlug("writing", slug);
  if (!data) notFound();

  const { meta, content } = data;

  return (
    <article className="mx-auto max-w-[var(--content-width)] space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{meta.title}</h1>
        <div className="flex items-center gap-2 mt-2 text-xs font-mono text-muted-foreground">
          <span>{meta.date}</span>
          {meta.readingTime && (
            <>
              <span>&middot;</span>
              <span>{meta.readingTime}</span>
            </>
          )}
          <span>&middot;</span>
          <Badge variant="outline" className="text-xs font-mono capitalize">
            {meta.status}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {meta.tags.map((tag) => (
            <Link key={tag} href={`/tag/${tag}`}>
              <Badge variant="secondary" className="text-xs font-mono">
                {tag}
              </Badge>
            </Link>
          ))}
        </div>
      </div>

      <MdxRenderer source={content} />

      {meta.relatedSlugs && meta.relatedSlugs.length > 0 && (
        <div className="border-t pt-6">
          <h2 className="text-sm font-medium text-muted-foreground mb-2">
            Related experiments
          </h2>
          <div className="flex flex-wrap gap-2">
            {meta.relatedSlugs.map((s) => (
              <Link
                key={s}
                href={`/experiments/${s}`}
                className="text-sm font-mono underline underline-offset-4 hover:text-foreground text-muted-foreground"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
