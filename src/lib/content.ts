import fs from "fs";
import path from "path";
import readingTime from "reading-time";
import type { ContentMeta, ContentType } from "./types";

const contentDir = path.join(process.cwd(), "src/content");

function getContentDirs(type: ContentType): string[] {
  const dir = path.join(contentDir, type === "experiment" ? "experiments" : "writing");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
}

function readMeta(type: ContentType, slug: string): ContentMeta | null {
  const dir = path.join(contentDir, type === "experiment" ? "experiments" : "writing", slug);
  const metaPath = path.join(dir, "meta.json");
  if (!fs.existsSync(metaPath)) return null;

  const raw = fs.readFileSync(metaPath, "utf-8");
  const meta: ContentMeta = JSON.parse(raw);
  meta.slug = slug;

  if (type === "writing") {
    const mdxPath = path.join(dir, "content.mdx");
    if (fs.existsSync(mdxPath)) {
      const content = fs.readFileSync(mdxPath, "utf-8");
      meta.readingTime = readingTime(content).text;
    }
  }

  return meta;
}

export function getAllContent(): ContentMeta[] {
  const experiments = getContentDirs("experiment").map((slug) => readMeta("experiment", slug));
  const writing = getContentDirs("writing").map((slug) => readMeta("writing", slug));

  return [...experiments, ...writing]
    .filter((m): m is ContentMeta => m !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getContentBySlug(
  type: ContentType,
  slug: string
): { meta: ContentMeta; content: string } | null {
  const meta = readMeta(type, slug);
  if (!meta) return null;

  const dir = path.join(contentDir, type === "experiment" ? "experiments" : "writing", slug);
  const mdxFile = type === "experiment" ? "notes.mdx" : "content.mdx";
  const mdxPath = path.join(dir, mdxFile);

  const content = fs.existsSync(mdxPath) ? fs.readFileSync(mdxPath, "utf-8") : "";

  return { meta, content };
}

export function getContentByTag(tag: string): ContentMeta[] {
  return getAllContent().filter((m) => m.tags.includes(tag));
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  for (const meta of getAllContent()) {
    for (const tag of meta.tags) {
      tags.add(tag);
    }
  }
  return Array.from(tags).sort();
}

export function getFeaturedContent(): ContentMeta[] {
  return getAllContent().filter((m) => m.featured);
}
