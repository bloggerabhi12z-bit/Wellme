import type { Article, ArticleFAQ, ArticleSection, ArticleSource } from "@/data/articles";
import type { Database } from "@/integrations/supabase/types";

type DbArticle = Database["public"]["Tables"]["articles"]["Row"];

export function articleFromDb(row: DbArticle): Article {
  return {
    slug: row.slug,
    title: row.title,
    description: row.description,
    category: row.category,
    readingTime: row.reading_time,
    publishedAt: row.published_at,
    updatedAt: row.updated_at,
    author: row.author,
    authorSlug: row.author_slug ?? "wellme-editorial",
    reviewer: row.reviewer,
    reviewerCredentials: row.reviewer_credentials,
    cover: row.cover || "",
    keywords: (row.keywords ?? []) as string[],
    tags: (row.tags ?? []) as string[],
    keyTakeaways: (row.key_takeaways ?? []) as string[],
    faqs: (row.faqs ?? []) as unknown as ArticleFAQ[],
    sources: (row.sources ?? []) as unknown as ArticleSource[],
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    sections: (row.sections ?? []) as ArticleSection[],
  };
}

/** Extract a slug-friendly ID for a heading */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

/** Build a table of contents from an article's h2/h3 sections */
export function buildTOC(sections: ArticleSection[]) {
  const toc: { id: string; text: string; level: 2 | 3 }[] = [];
  for (const s of sections) {
    if (s.type === "h2") toc.push({ id: headingId(s.text), text: s.text, level: 2 });
    if (s.type === "h3") toc.push({ id: headingId(s.text), text: s.text, level: 3 });
  }
  return toc;
}
