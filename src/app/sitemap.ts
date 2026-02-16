import type { MetadataRoute } from "next";
import { getAllContent } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://localhost:3000";

  const content = getAllContent().map((meta) => {
    const path =
      meta.type === "experiment"
        ? `/experiments/${meta.slug}`
        : `/writing/${meta.slug}`;
    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date(meta.date),
    };
  });

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/experiments`, lastModified: new Date() },
    { url: `${baseUrl}/writing`, lastModified: new Date() },
    ...content,
  ];
}
