"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ContentMeta } from "@/lib/types";

export function ContentCard({ meta }: { meta: ContentMeta }) {
  const href =
    meta.type === "experiment"
      ? `/experiments/${meta.slug}`
      : `/writing/${meta.slug}`;

  return (
    <Link href={href}>
      <Card className="transition-colors hover:bg-muted/50 h-full">
        <CardHeader>
          <div className="flex items-center gap-2 text-xs">
            <Badge variant="outline" className="text-xs font-mono capitalize">
              {meta.type}
            </Badge>
            {meta.type === "experiment" && (
              <Badge variant="secondary" className="text-xs font-mono capitalize">
                {meta.status}
              </Badge>
            )}
            <span className="text-muted-foreground font-mono">{meta.date}</span>
            {meta.readingTime && (
              <span className="text-muted-foreground font-mono">&middot; {meta.readingTime}</span>
            )}
          </div>
          <CardTitle className="text-lg">{meta.title}</CardTitle>
          <CardDescription>{meta.description}</CardDescription>
          <div className="flex flex-wrap gap-1 pt-1">
            {meta.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs font-mono"
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = `/tag/${tag}`;
                }}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
