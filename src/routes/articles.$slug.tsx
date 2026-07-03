import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import { ArticleContent } from "../components/site/ArticleContent";
import { ArticleToolbar } from "../components/site/ArticleToolbar";
import { DisqusComments } from "../components/site/DisqusComments";
import { NewsletterSignup } from "../components/site/NewsletterSignup";
import { getArticleBySlug, getArticles } from "../lib/article-api";
import { getAuthorBySlug } from "../lib/author-api";
import { articleFromDb, buildTOC } from "../lib/articles";
import type { Article } from "../data/articles";
import { categoryFromName } from "../data/articles";

export const Route = createFileRoute("/articles/$slug")({
  loader: async ({ params }) => {
    const row = await getArticleBySlug({ data: { slug: params.slug } });
    if (!row) throw notFound();
    const article = articleFromDb(row);
    const [all, author] = await Promise.all([
      getArticles(),
      getAuthorBySlug({ data: { slug: article.authorSlug } }).catch(() => null),
    ]);
    const related = all
      .filter((r) => r.slug !== article.slug)
      .map((r) => articleFromDb(r))
      .filter((r) => r.category === article.category || r.tags.some((t) => article.tags.includes(t)))
      .slice(0, 3);
    return { article, related, author };
  },
  head: ({ loaderData, params }) => {
    const a = loaderData?.article;
    if (!a) return { meta: [{ title: "Article not found — WellMe" }] };
    const canonical = `/articles/${params.slug}`;
    const title = a.seoTitle || `${a.title} — WellMe`;
    const description = a.seoDescription || a.description;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: a.keywords.join(", ") },
        { name: "author", content: a.author },
        { property: "article:published_time", content: a.publishedAt },
        { property: "article:modified_time", content: a.updatedAt },
        { property: "article:section", content: a.category },
        ...a.tags.map((t) => ({ property: "article:tag", content: t })),
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonical },
        { property: "og:image", content: a.cover },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: a.cover },
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": a.category.toLowerCase().includes("health") || a.category.toLowerCase().includes("medical") ? "MedicalWebPage" : "Article",
            headline: a.title,
            description: a.description,
            image: [a.cover],
            datePublished: a.publishedAt,
            dateModified: a.updatedAt,
            author: {
              "@type": "Person",
              name: a.author,
              url: `/authors/${a.authorSlug}`,
            },
            ...(a.reviewer ? { reviewedBy: { "@type": "Person", name: a.reviewer, jobTitle: a.reviewerCredentials || undefined } } : {}),
            publisher: {
              "@type": "Organization",
              name: "WellMe",
              logo: { "@type": "ImageObject", url: "/favicon.ico" },
            },
            mainEntityOfPage: canonical,
            keywords: a.keywords.join(", "),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "/" },
              { "@type": "ListItem", position: 2, name: "Articles", item: "/articles" },
              { "@type": "ListItem", position: 3, name: a.category, item: `/category/${categoryFromName(a.category)?.slug ?? ""}` },
              { "@type": "ListItem", position: 4, name: a.title, item: canonical },
            ],
          }),
        },
        ...(a.faqs.length > 0
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: a.faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                }),
              },
            ]
          : []),
      ],
    };
  },
  component: ArticlePage,
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-muted-foreground">{error.message}</p>
      </div>
    </SiteLayout>
  ),
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">Article not found</h1>
        <p className="mt-2 text-muted-foreground">The article you're looking for doesn't exist.</p>
        <Link to="/articles" className="mt-6 inline-block rounded-md bg-emerald-600 px-4 py-2 text-white">
          Browse all articles
        </Link>
      </div>
    </SiteLayout>
  ),
});

function ArticlePage() {
  const { article: a, related, author } = Route.useLoaderData() as {
    article: Article;
    related: Article[];
    author: { slug: string; name: string; bio: string; credentials: string; avatar: string | null } | null;
  };
  const toc = buildTOC(a.sections);
  const cat = categoryFromName(a.category);

  return (
    <SiteLayout>
      <article className="mx-auto max-w-6xl px-4 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-4">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-1">/</span>
          <Link to="/articles" className="hover:text-foreground">Articles</Link>
          <span className="mx-1">/</span>
          {cat ? (
            <>
              <Link to="/category/$slug" params={{ slug: cat.slug }} className="hover:text-foreground">
                {a.category}
              </Link>
              <span className="mx-1">/</span>
            </>
          ) : null}
          <span className="text-foreground line-clamp-1 inline">{a.title}</span>
        </nav>

        <div className="grid lg:grid-cols-[1fr_260px] gap-10">
          <div className="min-w-0">
            {cat && (
              <Link to="/category/$slug" params={{ slug: cat.slug }} className="text-xs font-semibold text-emerald-700 uppercase hover:underline">
                {a.category}
              </Link>
            )}
            <h1 className="mt-2 text-3xl md:text-4xl font-bold leading-tight">{a.title}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{a.description}</p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground border-b pb-5">
              <Link to="/authors/$slug" params={{ slug: a.authorSlug }} className="font-medium text-foreground hover:text-emerald-700">
                By {a.author}
              </Link>
              {a.reviewer && (
                <>
                  <span>·</span>
                  <span>Reviewed by <span className="text-foreground font-medium">{a.reviewer}</span>{a.reviewerCredentials ? `, ${a.reviewerCredentials}` : ""}</span>
                </>
              )}
              <span>·</span>
              <time dateTime={a.updatedAt}>
                Updated{" "}
                {new Date(a.updatedAt).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}
              </time>
              <span>·</span>
              <span>{a.readingTime} min read</span>
            </div>

            {a.cover && (
              <img
                src={a.cover}
                alt={a.title}
                className="mt-6 w-full rounded-xl object-cover aspect-[16/9]"
                loading="eager"
                fetchPriority="high"
              />
            )}

            <div className="mt-6">
              <ArticleToolbar title={a.title} url={`/articles/${a.slug}`} />
            </div>

            {/* Key takeaways */}
            {a.keyTakeaways.length > 0 && (
              <aside className="mt-8 rounded-xl border-l-4 border-emerald-500 bg-emerald-50/60 p-5">
                <h2 className="text-sm font-bold uppercase tracking-wide text-emerald-800">Key takeaways</h2>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {a.keyTakeaways.map((t, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            {/* Mobile TOC */}
            {toc.length > 1 && (
              <details className="mt-6 rounded-lg border bg-card p-4 lg:hidden">
                <summary className="cursor-pointer font-semibold">Table of contents</summary>
                <ol className="mt-3 space-y-1 text-sm">
                  {toc.map((t) => (
                    <li key={t.id} className={t.level === 3 ? "pl-4" : ""}>
                      <a href={`#${t.id}`} className="text-emerald-700 hover:underline">{t.text}</a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <ArticleContent sections={a.sections} />

            {/* Tags */}
            {a.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-2">
                {a.tags.map((t) => (
                  <Link
                    key={t}
                    to="/tag/$slug"
                    params={{ slug: t }}
                    className="rounded-full border bg-muted/40 px-3 py-1 text-xs font-medium hover:border-emerald-500 hover:text-emerald-700"
                  >
                    #{t}
                  </Link>
                ))}
              </div>
            )}

            {/* FAQ */}
            {a.faqs.length > 0 && (
              <section className="mt-12">
                <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
                <div className="space-y-3">
                  {a.faqs.map((f, i) => (
                    <details key={i} className="group rounded-lg border bg-card p-5">
                      <summary className="cursor-pointer font-semibold list-none flex items-center justify-between">
                        {f.q}
                        <span className="ml-4 text-emerald-600 group-open:rotate-45 transition-transform">+</span>
                      </summary>
                      <p className="mt-3 text-muted-foreground text-[15px] leading-relaxed">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Sources */}
            {a.sources.length > 0 && (
              <section className="mt-12 border-t pt-8">
                <h2 className="text-xl font-bold mb-3">Sources & references</h2>
                <ol className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground">
                  {a.sources.map((s, i) => (
                    <li key={i}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="text-emerald-700 hover:underline">
                        {s.title}
                      </a>
                      {s.publisher && <span> — {s.publisher}</span>}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Author bio */}
            {author && (
              <section className="mt-12 rounded-xl border bg-card p-6 flex flex-col sm:flex-row gap-5">
                {author.avatar && (
                  <img src={author.avatar} alt={author.name} className="h-20 w-20 rounded-full object-cover" loading="lazy" />
                )}
                <div>
                  <div className="text-xs font-semibold uppercase text-muted-foreground">Written by</div>
                  <h3 className="text-lg font-bold">
                    <Link to="/authors/$slug" params={{ slug: author.slug }} className="hover:text-emerald-700">
                      {author.name}
                    </Link>
                  </h3>
                  {author.credentials && <div className="text-sm text-muted-foreground">{author.credentials}</div>}
                  {author.bio && <p className="mt-2 text-sm">{author.bio}</p>}
                </div>
              </section>
            )}

            {/* Medical disclaimer */}
            <div className="mt-10 rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
              <strong className="text-foreground">Medical disclaimer:</strong> This article is for
              educational purposes and is not a substitute for professional medical advice, diagnosis,
              or treatment. Always consult a qualified healthcare provider before making health decisions.
            </div>

            {/* Toolbar bottom */}
            <div className="mt-8">
              <ArticleToolbar title={a.title} url={`/articles/${a.slug}`} />
            </div>

            {/* Comments */}
            <section className="mt-12">
              <h2 className="text-2xl font-bold mb-4">Comments</h2>
              <DisqusComments identifier={a.slug} title={a.title} url={`/articles/${a.slug}`} />
            </section>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {toc.length > 1 && (
                <nav aria-label="Table of contents" className="rounded-lg border bg-card p-4">
                  <div className="text-xs font-semibold uppercase text-muted-foreground mb-2">On this page</div>
                  <ol className="space-y-1.5 text-sm">
                    {toc.map((t) => (
                      <li key={t.id} className={t.level === 3 ? "pl-3" : ""}>
                        <a href={`#${t.id}`} className="text-muted-foreground hover:text-emerald-700">
                          {t.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <div className="rounded-lg border bg-card p-4 text-sm">
                <div className="font-semibold mb-2">Share</div>
                <ArticleToolbar title={a.title} url={`/articles/${a.slug}`} />
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t bg-muted/20">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <h2 className="text-2xl font-bold mb-6">Related articles</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to="/articles/$slug"
                  params={{ slug: r.slug }}
                  className="group rounded-xl border overflow-hidden bg-card hover:shadow-md transition"
                >
                  {r.cover && <img src={r.cover} alt={r.title} className="h-40 w-full object-cover" loading="lazy" />}
                  <div className="p-4">
                    <span className="text-[11px] font-semibold text-emerald-700 uppercase">{r.category}</span>
                    <h3 className="mt-1 font-semibold leading-snug group-hover:text-emerald-700">{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <NewsletterSignup />
      </section>
    </SiteLayout>
  );
}
