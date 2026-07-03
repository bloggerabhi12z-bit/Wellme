import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { SiteLayout } from "../components/site/SiteLayout";
import { getArticles } from "../lib/article-api";
import { articleFromDb } from "../lib/articles";
import { CATEGORIES, type Article } from "../data/articles";
import { useMemo, useState } from "react";

const searchSchema = z.object({
  q: z.string().optional().default(""),
  cat: z.string().optional().default(""),
  tag: z.string().optional().default(""),
});

type SearchState = z.infer<typeof searchSchema>;

export const Route = createFileRoute("/search")({
  validateSearch: (s) => searchSchema.parse(s),
  loader: async () => {
    const rows = await getArticles();
    return { articles: rows.map((r) => articleFromDb(r)) };
  },
  head: () => ({
    meta: [
      { title: "Search — WellMe" },
      { name: "description", content: "Search evidence-based health and fitness articles on WellMe." },
      { name: "robots", content: "noindex,follow" },
    ],
    links: [{ rel: "canonical", href: "/search" }],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { articles } = Route.useLoaderData() as { articles: Article[] };
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const [q, setQ] = useState(search.q);

  const allTags = useMemo(() => {
    const s = new Set<string>();
    articles.forEach((a) => a.tags.forEach((t) => s.add(t)));
    return Array.from(s).sort();
  }, [articles]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    return articles.filter((a) => {
      if (search.cat && a.category.toLowerCase() !== search.cat.toLowerCase()) return false;
      if (search.tag && !a.tags.map((t) => t.toLowerCase()).includes(search.tag.toLowerCase())) return false;
      if (!query) return true;
      const hay = [a.title, a.description, a.category, ...a.tags, ...a.keywords].join(" ").toLowerCase();
      return hay.includes(query);
    });
  }, [articles, q, search.cat, search.tag]);

  const suggestions = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query || query.length < 2) return [];
    return articles.filter((a) => a.title.toLowerCase().includes(query)).slice(0, 6);
  }, [articles, q]);

  return (
    <SiteLayout>
      <section className="border-b bg-muted/20">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <h1 className="text-3xl font-bold">Search</h1>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ search: (s: SearchState) => ({ ...s, q }) });
            }}
            className="mt-4 flex gap-2"
          >
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search articles, tags, topics…"
              className="flex-1 h-12 rounded-md border px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              autoFocus
            />
            <button type="submit" className="h-12 rounded-md bg-emerald-600 px-5 font-medium text-white hover:bg-emerald-700">
              Search
            </button>
          </form>

          {suggestions.length > 0 && (
            <div className="mt-3 rounded-md border bg-card">
              <div className="px-4 py-2 text-xs text-muted-foreground border-b">Suggestions</div>
              <ul>
                {suggestions.map((a) => (
                  <li key={a.slug}>
                    <Link
                      to="/articles/$slug"
                      params={{ slug: a.slug }}
                      className="block px-4 py-2 text-sm hover:bg-accent"
                    >
                      <span className="font-medium">{a.title}</span>
                      <span className="text-muted-foreground"> — {a.category}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-muted-foreground">Category:</span>
            <FilterChip active={!search.cat} onClick={() => navigate({ search: (s: SearchState) => ({ ...s, cat: "" }) })}>All</FilterChip>
            {CATEGORIES.filter((c) => c.slug !== "wellness").map((c) => (
              <FilterChip
                key={c.slug}
                active={search.cat === c.name}
                onClick={() => navigate({ search: (s: SearchState) => ({ ...s, cat: c.name }) })}
              >
                {c.name}
              </FilterChip>
            ))}
          </div>

          {allTags.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-muted-foreground">Tag:</span>
              <FilterChip active={!search.tag} onClick={() => navigate({ search: (s: SearchState) => ({ ...s, tag: "" }) })}>All</FilterChip>
              {allTags.slice(0, 20).map((t) => (
                <FilterChip
                  key={t}
                  active={search.tag === t}
                  onClick={() => navigate({ search: (s: SearchState) => ({ ...s, tag: t }) })}
                >
                  #{t}
                </FilterChip>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10">
        <div className="text-sm text-muted-foreground mb-4">
          {results.length} result{results.length === 1 ? "" : "s"}
        </div>
        <div className="grid gap-5">
          {results.map((a) => (
            <article key={a.slug} className="rounded-lg border bg-card p-5 hover:shadow-sm transition">
              <span className="text-xs font-semibold text-emerald-700 uppercase">{a.category}</span>
              <h2 className="mt-1 text-lg font-semibold">
                <Link to="/articles/$slug" params={{ slug: a.slug }} className="hover:text-emerald-700">
                  {a.title}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{a.description}</p>
            </article>
          ))}
          {results.length === 0 && (
            <p className="text-muted-foreground">No matches. Try a different keyword or clear filters.</p>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 ${active ? "bg-emerald-600 border-emerald-600 text-white" : "bg-background hover:border-emerald-500"}`}
    >
      {children}
    </button>
  );
}
