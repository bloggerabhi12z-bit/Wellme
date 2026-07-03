import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import { getAuthors } from "../lib/author-api";

interface AuthorRow {
  slug: string;
  name: string;
  bio: string;
  credentials: string;
  avatar: string | null;
  is_medical_reviewer: boolean;
}

export const Route = createFileRoute("/authors/")({
  loader: async () => {
    const authors = (await getAuthors()) as AuthorRow[];
    return { authors };
  },
  head: () => ({
    meta: [
      { title: "Authors & Medical Reviewers — WellMe" },
      { name: "description", content: "Meet the WellMe editorial team and medical reviewers behind our health and wellness articles." },
      { property: "og:title", content: "Authors & Medical Reviewers — WellMe" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/authors" },
    ],
    links: [{ rel: "canonical", href: "/authors" }],
  }),
  component: AuthorsIndex,
});

function AuthorsIndex() {
  const { authors } = Route.useLoaderData() as { authors: AuthorRow[] };
  return (
    <SiteLayout>
      <section className="border-b bg-muted/20">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h1 className="text-3xl md:text-4xl font-bold">Our authors & reviewers</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            WellMe articles are written by trained health writers and reviewed by qualified medical professionals.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((a: AuthorRow) => (
            <Link
              key={a.slug}
              to="/authors/$slug"
              params={{ slug: a.slug }}
              className="rounded-xl border bg-card p-6 hover:shadow-md transition"
            >
              <div className="flex items-center gap-4">
                {a.avatar ? (
                  <img src={a.avatar} alt={a.name} className="h-16 w-16 rounded-full object-cover" loading="lazy" />
                ) : (
                  <div className="h-16 w-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600" />
                )}
                <div>
                  <div className="font-bold">{a.name}</div>
                  {a.credentials && <div className="text-xs text-muted-foreground">{a.credentials}</div>}
                  {a.is_medical_reviewer && (
                    <span className="mt-1 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                      Medical reviewer
                    </span>
                  )}
                </div>
              </div>
              {a.bio && <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{a.bio}</p>}
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
