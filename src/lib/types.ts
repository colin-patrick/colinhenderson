export type ContentType = "experiment" | "writing";
export type ContentStatus = "draft" | "in-progress" | "complete";

export interface ContentMeta {
  title: string;
  description: string;
  date: string;
  type: ContentType;
  tags: string[];
  status: ContentStatus;
  featured: boolean;
  relatedSlugs?: string[];
  experienceUrl?: string;
  slug?: string;
  readingTime?: string;
}
