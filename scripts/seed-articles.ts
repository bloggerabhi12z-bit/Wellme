import { createClient } from "@supabase/supabase-js";
import { articles } from "../src/data/articles";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(url, key);

async function seed() {
  const { data: existing } = await supabase.from("articles").select("id").limit(1);
  if (existing && existing.length > 0) {
    console.log("Articles already seeded.");
    return;
  }

  const toInsert = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    description: a.description,
    category: a.category,
    reading_time: a.readingTime,
    published_at: a.publishedAt,
    updated_at: a.updatedAt,
    author: a.author,
    cover: a.cover,
    keywords: a.keywords,
    sections: a.sections as unknown as Record<string, unknown>[],
  }));

  const { error } = await supabase.from("articles").insert(toInsert as any);
  if (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
  console.log(`Seeded ${toInsert.length} articles.`);
}

seed();
