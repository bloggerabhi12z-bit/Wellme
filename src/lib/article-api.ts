import { createServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { z } from "zod";

type ArticleInsert = Database["public"]["Tables"]["articles"]["Insert"];

const sectionSchema = z.union([
  z.object({ type: z.literal("p"), text: z.string() }),
  z.object({ type: z.literal("h2"), text: z.string() }),
  z.object({ type: z.literal("h3"), text: z.string() }),
  z.object({ type: z.literal("h4"), text: z.string() }),
  z.object({ type: z.literal("ul"), items: z.array(z.string()) }),
  z.object({ type: z.literal("ol"), items: z.array(z.string()) }),
  z.object({ type: z.literal("quote"), text: z.string() }),
  z.object({ type: z.literal("image"), src: z.string().url(), alt: z.string(), caption: z.string().optional() }),
  z.object({ type: z.literal("callout"), variant: z.enum(["tip", "warning", "note"]), text: z.string() }),
  z.object({ type: z.literal("youtube"), id: z.string(), title: z.string().optional() }),
  z.object({ type: z.literal("table"), headers: z.array(z.string()), rows: z.array(z.array(z.string())) }),
]);

const articleInputSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(500),
  category: z.string().min(1),
  reading_time: z.number().min(1).max(120),
  published_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  author: z.string().min(1).default("WellMe Editorial Team"),
  author_slug: z.string().default("wellme-editorial"),
  reviewer: z.string().nullable().optional(),
  reviewer_credentials: z.string().nullable().optional(),
  cover: z.string().url().optional().nullable(),
  keywords: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  key_takeaways: z.array(z.string()).default([]),
  faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  sources: z.array(z.object({ title: z.string(), url: z.string().url(), publisher: z.string().optional() })).default([]),
  seo_title: z.string().nullable().optional(),
  seo_description: z.string().nullable().optional(),
  sections: z.array(sectionSchema).min(1),
});

export const getArticles = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
});

export const getArticleBySlug = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string() }).parse(d))
  .handler(async ({ data }) => {
    const { data: article, error } = await supabase
      .from("articles")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return article;
  });

const adminKeySchema = z.object({ adminKey: z.string().min(1) });

function assertAdminKey(key: string) {
  const expected = process.env.ADMIN_KEY;
  if (!expected || key !== expected) {
    throw new Error("Unauthorized");
  }
}

export const createArticle = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => articleInputSchema.merge(adminKeySchema).parse(d))
  .handler(async ({ data }) => {
    assertAdminKey(data.adminKey);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const payload: ArticleInsert = {
      slug: data.slug,
      title: data.title,
      description: data.description,
      category: data.category,
      reading_time: data.reading_time,
      published_at: data.published_at,
      updated_at: data.published_at,
      author: data.author,
      author_slug: data.author_slug,
      reviewer: data.reviewer ?? null,
      reviewer_credentials: data.reviewer_credentials ?? null,
      cover: data.cover ?? null,
      keywords: data.keywords,
      tags: data.tags,
      key_takeaways: data.key_takeaways,
      faqs: data.faqs as ArticleInsert["faqs"],
      sources: data.sources as ArticleInsert["sources"],
      seo_title: data.seo_title ?? null,
      seo_description: data.seo_description ?? null,
      sections: data.sections as ArticleInsert["sections"],
    };
    const { error } = await supabaseAdmin.from("articles").insert(payload);
    if (error) throw new Error(error.message);
    return { success: true };
  });

export const updateArticle = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ id: z.string().uuid(), data: articleInputSchema.partial(), adminKey: z.string().min(1) }).parse(d),
  )
  .handler(async ({ data }) => {
    assertAdminKey(data.adminKey);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const payload = { ...data.data } as ArticleInsert;
    if (data.data.sections) {
      payload.sections = data.data.sections as ArticleInsert["sections"];
    }
    const { error } = await supabaseAdmin.from("articles").update(payload).eq("id", data.id);
    if (error) throw new Error(error.message);
    return { success: true };
  });

export const deleteArticle = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string; adminKey: string }) =>
    z.object({ id: z.string().uuid(), adminKey: z.string().min(1) }).parse(d),
  )
  .handler(async ({ data }) => {
    assertAdminKey(data.adminKey);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("articles").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { success: true };
  });

export const verifyAdminKey = createServerFn({ method: "POST" })
  .inputValidator((d: { adminKey: string }) => adminKeySchema.parse(d))
  .handler(async ({ data }) => {
    assertAdminKey(data.adminKey);
    return { valid: true };
  });
