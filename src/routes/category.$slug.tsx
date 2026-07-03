import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import { getArticles } from "../lib/article-api";
import { articleFromDb } from "../lib/articles";
import { CATEGORIES, categoryBySlug, type Article } from "../data/articles";

export const Route = createFileRoute("/category/$slug")({
  loader: async ({ params }) => {
    const cat = categoryBySlug(params.slug);
    if (!cat) throw notFound();
    const rows = await getArticles();
    const articles = rows
      .map((r) => articleFromDb(r))
      .filter((a) => a.category.toLowerCase() === cat.name.toLowerCase());
    return { cat, articles };
  },
  head: ({ loaderData, params }) => {
    const c = loaderData?.cat;
    if (!c) return { meta: [{ title: "Category — WellMe" }] };
    const title = `${c.name} — Evidence-based ${c.name.toLowerCase()} articles | WellMe`;
    return {
      meta: [
        { title },
        { name: "description", content: c.intro },
        { property: "og:title", content: title },
        { property: "og:description", content: c.intro },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/category/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/category/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: c.name,
            description: c.intro,
            url: `/category/${params.slug}`,
          }),
        },
      ],
    };
  },
  component: CategoryPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">Category not found</h1>
        <div className="mt-6 flex justify-center flex-wrap gap-2">
          {CATEGORIES.filter((c) => c.slug !== "wellness").map((c) => (
            <Link key={c.slug} to="/category/$slug" params={{ slug: c.slug }} className="rounded-full border px-3 py-1 text-sm">
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </SiteLayout>
  ),
});

function CategoryPage() {
  const { cat, articles } = Route.useLoaderData() as { cat: { name: string; intro: string; slug: string }; articles: Article[] };
  const newest = articles;
  const popular = [...articles].sort((a, b) => b.readingTime - a.readingTime).slice(0, 4);
  const top = articles.slice(0, 3);

  return (
    <SiteLayout>
      <section className="border-b bg-gradient-to-br from-emerald-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-3">
            <Link to="/" className="hover:text-foreground">Home</Link> / <Link to="/articles" className="hover:text-foreground">Articles</Link> / <span className="text-foreground">{cat.name}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold">{cat.name}</h1>
          <p className="mt-3 max-w-3xl text-lg text-muted-foreground">{cat.intro}</p>
        </div>
      </section>

      {top.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold mb-4">Top {cat.name.toLowerCase()} articles</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {top.map((a) => (
              <Link key={a.slug} to="/articles/$slug" params={{ slug: a.slug }} className="group rounded-xl border overflow-hidden bg-card hover:shadow-md transition">
                {a.cover && <img src={a.cover} alt={a.title} className="h-40 w-full object-cover" loading="lazy" />}
                <div className="p-4">
                  <h3 className="font-semibold group-hover:text-emerald-700 leading-snug">{a.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{a.readingTime} min read</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-6 grid gap-10 lg:grid-cols-[1fr_300px]">
        <div>
          <h2 className="text-2xl font-bold mb-4">Newest</h2>
          {newest.length === 0 ? (
            <p className="text-muted-foreground">No articles yet in this category.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {newest.map((a) => (
                <article key={a.slug} className="rounded-xl border overflow-hidden bg-card hover:shadow-md transition">
                  <Link to="/articles/$slug" params={{ slug: a.slug }}>
                    {a.cover && <img src={a.cover} alt={a.title} className="h-40 w-full object-cover" loading="lazy" />}
                  </Link>
                  <div className="p-4">
                    <h3 className="font-semibold leading-snug">
                      <Link to="/articles/$slug" params={{ slug: a.slug }} className="hover:text-emerald-700">{a.title}</Link>
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{a.description}</p>
                    <p className="mt-2 text-xs text-muted-foreground">{a.readingTime} min read</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
        <aside className="space-y-6">
          <div className="rounded-xl border bg-card p-5">
            <div className="text-xs font-semibold uppercase text-muted-foreground mb-2">Popular</div>
            <ol className="space-y-2 text-sm">
              {popular.map((a, i) => (
                <li key={a.slug} className="flex gap-2">
                  <span className="text-emerald-600 font-bold">{i + 1}.</span>
                  <Link to="/articles/$slug" params={{ slug: a.slug }} className="hover:text-emerald-700 leading-snug">{a.title}</Link>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <div className="text-xs font-semibold uppercase text-muted-foreground mb-2">Other categories</div>
            <ul className="space-y-1 text-sm">
              {CATEGORIES.filter((c) => c.slug !== "wellness" && c.slug !== cat.slug).map((c) => (
                <li key={c.slug}>
                  <Link to="/category/$slug" params={{ slug: c.slug }} className="hover:text-emerald-700">{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Category FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="text-2xl font-bold mb-4">Common questions about {cat.name.toLowerCase()}</h2>
        <div className="space-y-3">
          {[
            { q: `How does WellMe choose ${cat.name.toLowerCase()} topics to cover?`, a: `Our editors track reader questions, common searches, and updates from institutions like the WHO, NIH, and Cochrane to identify the most relevant ${cat.name.toLowerCase()} topics.` },
            { q: "Are these articles medically reviewed?", a: "Articles on medical topics are reviewed by qualified healthcare professionals. See our Medical Review Policy for details." },
            { q: "How often are articles updated?", a: "We update articles whenever new significant research is published, and revisit older content on a rolling schedule." },
          ].map((f) => (
            <details key={f.q} className="group rounded-lg border bg-card p-5">
              <summary className="cursor-pointer font-semibold list-none flex items-center justify-between">
                {f.q}
                <span className="ml-4 text-emerald-600 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
