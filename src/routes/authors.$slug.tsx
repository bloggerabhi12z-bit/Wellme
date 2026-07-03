import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import { getAuthorBySlug } from "../lib/author-api";
import { getArticles } from "../lib/article-api";
import { articleFromDb } from "../lib/articles";
import type { Article } from "../data/articles";

interface AuthorRow {
  slug: string;
  name: string;
  bio: string;
  credentials: string;
  avatar: string | null;
  twitter: string | null;
  linkedin: string | null;
  website: string | null;
  is_medical_reviewer: boolean;
}

export const Route = createFileRoute("/authors/$slug")({
  loader: async ({ params }) => {
    const author = (await getAuthorBySlug({ data: { slug: params.slug } })) as AuthorRow | null;
    if (!author) throw notFound();
    const rows = await getArticles();
    const articles = rows.map((r) => articleFromDb(r)).filter((a) => a.authorSlug === params.slug);
    return { author, articles };
  },
  head: ({ loaderData, params }) => {
    const a = loaderData?.author;
    if (!a) return { meta: [{ title: "Author — WellMe" }] };
    const title = `${a.name}${a.credentials ? `, ${a.credentials}` : ""} — Author at WellMe`;
    return {
      meta: [
        { title },
        { name: "description", content: a.bio || `Articles by ${a.name} on WellMe.` },
        { property: "og:title", content: title },
        { property: "og:type", content: "profile" },
        { property: "og:url", content: `/authors/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/authors/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: a.name,
            jobTitle: a.credentials || undefined,
            description: a.bio || undefined,
            image: a.avatar || undefined,
            url: `/authors/${params.slug}`,
            sameAs: [a.twitter, a.linkedin, a.website].filter(Boolean),
          }),
        },
      ],
    };
  },
  component: AuthorPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">Author not found</h1>
        <Link to="/authors" className="mt-6 inline-block text-emerald-700">← All authors</Link>
      </div>
    </SiteLayout>
  ),
});

function AuthorPage() {
  const { author, articles } = Route.useLoaderData() as { author: AuthorRow; articles: Article[] };

  return (
    <SiteLayout>
      <section className="border-b bg-muted/20">
        <div className="mx-auto max-w-4xl px-4 py-12">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-3">
            <Link to="/" className="hover:text-foreground">Home</Link> / <Link to="/authors" className="hover:text-foreground">Authors</Link> / <span className="text-foreground">{author.name}</span>
          </nav>
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {author.avatar ? (
              <img src={author.avatar} alt={author.name} className="h-24 w-24 rounded-full object-cover" />
            ) : (
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 shrink-0" />
            )}
            <div>
              <h1 className="text-3xl font-bold">{author.name}</h1>
              {author.credentials && <div className="text-muted-foreground">{author.credentials}</div>}
              {author.is_medical_reviewer && (
                <span className="mt-2 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                  Medical reviewer
                </span>
              )}
              {author.bio && <p className="mt-3 max-w-2xl text-[15px]">{author.bio}</p>}
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                {author.twitter && <a href={author.twitter} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">Twitter</a>}
                {author.linkedin && <a href={author.linkedin} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">LinkedIn</a>}
                {author.website && <a href={author.website} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">Website</a>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Articles by {author.name}</h2>
        {articles.length === 0 ? (
          <p className="text-muted-foreground">No articles published yet.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <article key={a.slug} className="rounded-xl border overflow-hidden bg-card hover:shadow-md transition">
                <Link to="/articles/$slug" params={{ slug: a.slug }}>
                  {a.cover && <img src={a.cover} alt={a.title} className="h-40 w-full object-cover" loading="lazy" />}
                </Link>
                <div className="p-4">
                  <span className="text-xs font-semibold text-emerald-700 uppercase">{a.category}</span>
                  <h3 className="mt-1 font-semibold leading-snug">
                    <Link to="/articles/$slug" params={{ slug: a.slug }} className="hover:text-emerald-700">{a.title}</Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
