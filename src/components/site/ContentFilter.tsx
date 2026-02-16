"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function ContentFilter({ tags }: { tags: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTag = searchParams.get("tag") ?? "";

  function handleChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("tag", value);
    } else {
      params.delete("tag");
    }
    router.push(`?${params.toString()}`);
  }

  return (
    <ToggleGroup
      type="single"
      value={activeTag}
      onValueChange={handleChange}
      className="flex-wrap justify-start"
    >
      {tags.map((tag) => (
        <ToggleGroupItem key={tag} value={tag} size="sm" className="text-xs">
          {tag}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
