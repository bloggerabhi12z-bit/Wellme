import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { CATEGORIES } from "@/data/articles";

// TODO: replace with your project URL once a project name or custom domain is set.
const BASE_URL = "";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const { data: articles } = await supabase
          .from("articles")
          .select("slug, updated_at, tags")
          .eq("status", "published");

        const { data: authors } = await supabase.from("authors").select("slug, updated_at");

        // Collect unique tags
        const tagSet = new Set<string>();
        (articles ?? []).forEach((a) => (a.tags ?? []).forEach((t: string) => tagSet.add(t)));

        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "daily", priority: "1.0" },
          { path: "/articles", changefreq: "daily", priority: "0.9" },
          { path: "/calculators", changefreq: "monthly", priority: "0.8" },
          { path: "/authors", changefreq: "monthly", priority: "0.6" },
          { path: "/search", changefreq: "monthly", priority: "0.4" },
          { path: "/about", changefreq: "monthly", priority: "0.5" },
          { path: "/contact", changefreq: "monthly", priority: "0.4" },
          { path: "/editorial-policy", changefreq: "yearly", priority: "0.4" },
          { path: "/medical-review-policy", changefreq: "yearly", priority: "0.4" },
          { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
          { path: "/cookie-policy", changefreq: "yearly", priority: "0.3" },
          { path: "/terms", changefreq: "yearly", priority: "0.3" },
          { path: "/disclaimer", changefreq: "yearly", priority: "0.3" },
          ...CATEGORIES.filter((c) => c.slug !== "wellness").map((c) => ({
            path: `/category/${c.slug}`,
            changefreq: "weekly" as const,
            priority: "0.7",
          })),
          ...Array.from(tagSet).map((t) => ({
            path: `/tag/${encodeURIComponent(t)}`,
            changefreq: "weekly" as const,
            priority: "0.5",
          })),
          ...(articles ?? []).map((a) => ({
            path: `/articles/${a.slug}`,
            lastmod: a.updated_at,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...(authors ?? []).map((au) => ({
            path: `/authors/${au.slug}`,
            changefreq: "monthly" as const,
            priority: "0.5",
          })),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
