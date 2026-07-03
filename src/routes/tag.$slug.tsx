import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import { getArticles } from "../lib/article-api";
import { articleFromDb } from "../lib/articles";
import type { Article } from "../data/articles";

export const Route = createFileRoute("/tag/$slug")({
  loader: async ({ params }) => {
    const rows = await getArticles();
    const articles = rows
      .map((r) => articleFromDb(r))
      .filter((a) => a.tags.map((t) => t.toLowerCase()).includes(params.slug.toLowerCase()));
    return { tag: params.slug, articles };
  },
  head: ({ params }) => {
    const title = `#${params.slug} — Articles tagged ${params.slug} | WellMe`;
    return {
      meta: [
        { title },
        { name: "description", content: `Every WellMe article tagged #${params.slug} — evidence-based health guides.` },
        { property: "og:title", content: title },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/tag/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/tag/${params.slug}` }],
    };
  },
  component: TagPage,
});

function TagPage() {
  const { tag, articles } = Route.useLoaderData() as { tag: string; articles: Article[] };
  return (
    <SiteLayout>
      <section className="border-b bg-muted/20">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-3">
            <Link to="/" className="hover:text-foreground">Home</Link> / <span className="text-foreground">#{tag}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold">#{tag}</h1>
          <p className="mt-2 text-muted-foreground">
            {articles.length} article{articles.length === 1 ? "" : "s"} tagged with <strong>#{tag}</strong>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        {articles.length === 0 ? (
          <p className="text-muted-foreground">No articles found for this tag yet.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <article key={a.slug} className="rounded-xl border overflow-hidden bg-card hover:shadow-md transition">
                <Link to="/articles/$slug" params={{ slug: a.slug }}>
                  {a.cover && <img src={a.cover} alt={a.title} className="h-44 w-full object-cover" loading="lazy" />}
                </Link>
                <div className="p-5">
                  <span className="text-xs font-semibold text-emerald-700 uppercase">{a.category}</span>
                  <h2 className="mt-1 font-semibold leading-snug">
                    <Link to="/articles/$slug" params={{ slug: a.slug }} className="hover:text-emerald-700">{a.title}</Link>
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{a.description}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
