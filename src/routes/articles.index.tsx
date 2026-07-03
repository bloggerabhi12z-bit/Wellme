import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import { getArticles } from "../lib/article-api";
import { articleFromDb } from "../lib/articles";
import { CATEGORIES, type Article } from "../data/articles";

export const Route = createFileRoute("/articles/")({
  loader: async () => {
    const rows = await getArticles();
    return { articles: rows.map((r) => articleFromDb(r)) };
  },
  component: ArticlesIndex,
  head: () => ({
    meta: [
      { title: "All Health Articles — WellMe" },
      {
        name: "description",
        content:
          "Every WellMe health article: fitness, nutrition, mental health, weight loss, women's health, and home remedies — all evidence-based.",
      },
      { property: "og:title", content: "All Articles — WellMe" },
      { property: "og:description", content: "Evidence-based articles on health, fitness, nutrition and wellness." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/articles" },
    ],
    links: [{ rel: "canonical", href: "/articles" }],
  }),
});

function ArticlesIndex() {
  const { articles } = Route.useLoaderData();

  const grouped = CATEGORIES.filter((c) => c.slug !== "wellness")
    .map((c) => ({ cat: c, items: articles.filter((a: Article) => a.category.toLowerCase() === c.name.toLowerCase()) }))
    .filter((g) => g.items.length > 0);

  return (
    <SiteLayout>
      <section className="border-b bg-muted/20">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h1 className="text-3xl md:text-4xl font-bold">All articles</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Practical, research-backed guides across fitness, nutrition, mental health, weight loss,
            women's health, and home remedies.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => c.slug !== "wellness").map((c) => (
              <Link
                key={c.slug}
                to="/category/$slug"
                params={{ slug: c.slug }}
                className="rounded-full border bg-background px-3 py-1 text-xs font-medium hover:border-emerald-500 hover:text-emerald-700"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-10 space-y-14">
        {grouped.length === 0 ? (
          <p className="text-muted-foreground">No published articles yet.</p>
        ) : (
          grouped.map(({ cat, items }) => (
            <div key={cat.slug}>
              <div className="flex items-end justify-between mb-4">
                <h2 className="text-2xl font-bold">{cat.name}</h2>
                <Link to="/category/$slug" params={{ slug: cat.slug }} className="text-sm text-emerald-700 font-medium hover:underline">
                  View all {cat.name.toLowerCase()} →
                </Link>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.slice(0, 6).map((a: Article) => (
                  <article key={a.slug} className="rounded-xl border overflow-hidden bg-card hover:shadow-md transition">
                    <Link to="/articles/$slug" params={{ slug: a.slug }}>
                      {a.cover && <img src={a.cover} alt={a.title} className="h-44 w-full object-cover" loading="lazy" />}
                    </Link>
                    <div className="p-5">
                      <span className="text-xs font-semibold text-emerald-700 uppercase">{a.category}</span>
                      <h3 className="mt-1 text-lg font-semibold leading-snug">
                        <Link to="/articles/$slug" params={{ slug: a.slug }} className="hover:text-emerald-700">
                          {a.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{a.description}</p>
                      <div className="mt-3 text-xs text-muted-foreground">
                        {a.readingTime} min read
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))
        )}
      </section>
    </SiteLayout>
  );
}
