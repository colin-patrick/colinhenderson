import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllContent, getContentBySlug } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MdxRenderer } from "@/components/site/MdxRenderer";
import { codeToHtml } from "shiki";

export async function generateStaticParams() {
  return getAllContent()
    .filter((m) => m.type === "experiment")
    .map((m) => ({ slug: m.slug! }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getContentBySlug("experiment", slug);
  if (!data) return {};
  return {
    title: data.meta.title,
    description: data.meta.description,
  };
}

function getExperimentSources(slug: string): { name: string; code: string }[] {
  const compDir = path.join(process.cwd(), "src/components/experiments", slug);
  if (!fs.existsSync(compDir)) return [];
  return fs
    .readdirSync(compDir)
    .filter((f) => f.endsWith(".tsx") || f.endsWith(".ts"))
    .map((f) => ({
      name: f,
      code: fs.readFileSync(path.join(compDir, f), "utf-8"),
    }));
}

async function CodeBlock({ code }: { code: string }) {
  const html = await codeToHtml(code, {
    lang: "tsx",
    themes: { light: "github-light", dark: "github-dark" },
  });
  return (
    <div
      className="overflow-auto rounded-md border text-sm [&_pre]:p-4"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default async function ExperimentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getContentBySlug("experiment", slug);
  if (!data) notFound();

  const { meta, content } = data;
  const sources = getExperimentSources(slug);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{meta.title}</h1>
        <p className="text-muted-foreground mt-1">{meta.description}</p>
        <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
          <span>{meta.date}</span>
          <span>&middot;</span>
          <Badge variant="outline" className="text-xs capitalize">
            {meta.status}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {meta.tags.map((tag) => (
            <Link key={tag} href={`/tag/${tag}`}>
              <Badge variant="secondary" className="text-xs">
                {tag}
              </Badge>
            </Link>
          ))}
        </div>
      </div>

      <Tabs defaultValue="notes">
        <TabsList>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="experience" className="mt-4">
          {meta.experienceUrl ? (
            <div className="rounded-md border p-6">
              <p className="text-sm text-muted-foreground mb-3">
                This experiment has a dedicated page.
              </p>
              <Link
                href={meta.experienceUrl}
                className="text-sm underline underline-offset-4 hover:text-foreground"
              >
                View experience &rarr;
              </Link>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Interactive experience coming soon.
            </p>
          )}
        </TabsContent>
        <TabsContent value="notes" className="mt-4">
          <MdxRenderer source={content} />
        </TabsContent>
        <TabsContent value="code" className="mt-4">
          {sources.length > 0 ? (
            <div className="space-y-4">
              {sources.map((s) => (
                <div key={s.name}>
                  <p className="text-xs font-mono text-muted-foreground mb-2">{s.name}</p>
                  <CodeBlock code={s.code} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No component source files found. Check the{" "}
              <Link href="/registry" className="underline underline-offset-4">
                registry
              </Link>{" "}
              for related components.
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
