import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import { NewsletterSignup } from "../components/site/NewsletterSignup";
import { getArticles } from "../lib/article-api";
import { articleFromDb } from "../lib/articles";
import { CATEGORIES, type Article } from "../data/articles";
import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  loader: async () => {
    const rows = await getArticles();
    const articles = rows.map((r) => articleFromDb(r));
    return { articles };
  },
  component: Home,
  head: () => ({
    meta: [
      { title: "WellMe — Evidence-Based Health, Fitness & Wellness Guides" },
      {
        name: "description",
        content:
          "WellMe publishes practical, science-backed articles on fitness, nutrition, sleep, mental wellness, weight loss and home remedies — plus free health calculators.",
      },
      { property: "og:title", content: "WellMe — Evidence-Based Health & Wellness" },
      {
        property: "og:description",
        content:
          "Practical, science-backed articles on fitness, nutrition, sleep, and mental wellness.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "WellMe",
          url: "/",
          description: "Evidence-based health, fitness and wellness guides.",
          potentialAction: {
            "@type": "SearchAction",
            target: "/search?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),
});

const activeCategories = CATEGORIES.filter((c) => c.slug !== "wellness").slice(0, 6);

function Home() {
  const { articles } = Route.useLoaderData() as { articles: Article[] };
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const featured = articles[0];
  const latest = articles.slice(0, 6);
  const trending = [...articles].sort((a, b) => b.readingTime - a.readingTime).slice(0, 4);
  const editorsPicks = articles.slice(1, 4);
  const popular = articles.slice(0, 5);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    navigate({ to: "/search", search: { q: query } });
  }

  if (!featured) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="text-3xl font-bold">Welcome to WellMe</h1>
          <p className="mt-3 text-muted-foreground">Publishing science-backed health guides. First articles coming soon.</p>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      {/* Hero + Search */}
      <section className="relative border-b bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 text-center">
          <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">
            Evidence-based health & wellness
          </p>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight leading-tight max-w-4xl mx-auto">
            Trusted health guidance for a stronger body and calmer mind
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
            Practical, research-backed articles on fitness, nutrition, mental health, weight loss,
            women's health and home remedies — plus free health calculators.
          </p>
          <form onSubmit={onSearch} role="search" className="mt-8 max-w-xl mx-auto flex">
            <label htmlFor="hero-search" className="sr-only">Search WellMe</label>
            <input
              id="hero-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search 'protein', 'BMI', 'PCOS'…"
              className="flex-1 h-12 rounded-l-md border border-r-0 px-4 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button type="submit" className="h-12 rounded-r-md bg-emerald-600 px-6 font-medium text-white hover:bg-emerald-700">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeader title="Latest articles" href="/articles" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      {/* Trending */}
      <section className="border-y bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <SectionHeader title="Trending this week" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {trending.map((a, i) => (
              <Link
                key={a.slug}
                to="/articles/$slug"
                params={{ slug: a.slug }}
                className="group rounded-xl border bg-card p-5 hover:shadow-md transition flex gap-4"
              >
                <span className="text-3xl font-black text-emerald-600/60 leading-none">{i + 1}</span>
                <div>
                  <span className="text-[11px] font-semibold text-emerald-700 uppercase">{a.category}</span>
                  <h3 className="mt-1 font-semibold leading-snug group-hover:text-emerald-700">
                    {a.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeader title="Explore by category" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeCategories.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="rounded-xl border p-6 hover:shadow-md hover:border-emerald-500 transition bg-card group"
            >
              <div className="font-bold text-lg group-hover:text-emerald-700">{c.name}</div>
              <p className="text-sm text-muted-foreground mt-2">{c.description}</p>
              <div className="mt-3 text-sm font-medium text-emerald-700">Browse {c.name.toLowerCase()} →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured / Editor's Picks */}
      <section className="mx-auto max-w-6xl px-4 py-6">
        <SectionHeader title="Editor's picks" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Link
            to="/articles/$slug"
            params={{ slug: featured.slug }}
            className="lg:col-span-2 group rounded-2xl border overflow-hidden hover:shadow-lg transition bg-card"
          >
            {featured.cover && (
              <img src={featured.cover} alt={featured.title} className="w-full h-72 object-cover" loading="lazy" />
            )}
            <div className="p-6">
              <span className="text-xs font-semibold text-emerald-700 uppercase">{featured.category}</span>
              <h3 className="mt-2 text-2xl font-bold group-hover:text-emerald-700">{featured.title}</h3>
              <p className="mt-2 text-muted-foreground line-clamp-2">{featured.description}</p>
            </div>
          </Link>
          <div className="grid gap-4">
            {editorsPicks.map((a) => (
              <Link
                key={a.slug}
                to="/articles/$slug"
                params={{ slug: a.slug }}
                className="group rounded-xl border p-4 bg-card hover:shadow-md transition flex gap-3"
              >
                {a.cover && <img src={a.cover} alt="" className="h-20 w-24 rounded object-cover shrink-0" loading="lazy" />}
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold text-emerald-700 uppercase">{a.category}</span>
                  <h4 className="mt-1 font-semibold text-sm leading-snug group-hover:text-emerald-700 line-clamp-2">{a.title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular this week list */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeader title="Popular this week" />
        <ol className="grid gap-3 md:grid-cols-2">
          {popular.map((a, i) => (
            <li key={a.slug} className="flex items-center gap-4 rounded-lg border bg-card p-4 hover:shadow-sm transition">
              <span className="text-2xl font-black text-emerald-600 w-8 shrink-0">{i + 1}</span>
              <Link to="/articles/$slug" params={{ slug: a.slug }} className="font-medium hover:text-emerald-700 line-clamp-2">
                {a.title}
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Health Calculators */}
      <section className="border-y bg-gradient-to-br from-teal-50 to-emerald-50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <SectionHeader title="Free health calculators" />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[
              { name: "BMI Calculator", desc: "Body Mass Index" },
              { name: "BMR Calculator", desc: "Basal metabolic rate" },
              { name: "TDEE Calculator", desc: "Daily calorie need" },
              { name: "Calorie Calculator", desc: "Goal-based calories" },
              { name: "Protein Calculator", desc: "Daily protein target" },
              { name: "Water Intake", desc: "Daily hydration" },
              { name: "Ideal Weight", desc: "Healthy weight range" },
              { name: "Pregnancy Due Date", desc: "Estimated due date" },
            ].map((c) => (
              <Link
                key={c.name}
                to="/calculators"
                className="rounded-xl border bg-card p-4 hover:shadow-md hover:border-emerald-500 transition"
              >
                <div className="font-semibold text-sm">{c.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{c.desc}</div>
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link to="/calculators" className="inline-flex items-center rounded-md bg-emerald-600 px-5 py-3 text-white font-medium hover:bg-emerald-700">
              See all calculators →
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <NewsletterSignup />
      </section>

      {/* Author section */}
      <section className="border-y bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center">
          <SectionHeader title="Who writes WellMe?" center />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our team of health journalists and researchers writes every article, checked against
            peer-reviewed sources and reputable institutions like the WHO, NIH, and Cochrane. Medical
            topics are additionally reviewed by qualified healthcare professionals.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/authors" className="rounded-md border px-5 py-2 font-medium hover:bg-accent">
              Meet the team
            </Link>
            <Link to="/editorial-policy" className="rounded-md border px-5 py-2 font-medium hover:bg-accent">
              Editorial policy
            </Link>
            <Link to="/medical-review-policy" className="rounded-md border px-5 py-2 font-medium hover:bg-accent">
              Medical review
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-14">
        <SectionHeader title="Frequently asked questions" center />
        <div className="space-y-3">
          {HOMEPAGE_FAQ.map((f) => (
            <details key={f.q} className="group rounded-lg border bg-card p-5">
              <summary className="cursor-pointer font-semibold list-none flex items-center justify-between">
                {f.q}
                <span className="ml-4 text-emerald-600 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground text-[15px] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="mx-auto max-w-4xl px-4 pb-14">
        <div className="rounded-lg border bg-muted/40 p-5 text-sm text-muted-foreground">
          <strong className="text-foreground">Medical disclaimer:</strong> Content on WellMe is
          for informational and educational purposes only and does not constitute medical advice,
          diagnosis, or treatment. Always consult a qualified healthcare professional for personal
          medical concerns.
        </div>
      </section>
    </SiteLayout>
  );
}

const HOMEPAGE_FAQ = [
  {
    q: "Is the content on WellMe medically accurate?",
    a: "Every article is researched against peer-reviewed sources and reputable institutions like the WHO, NIH, and Cochrane. Medical topics are additionally reviewed by qualified healthcare professionals and updated regularly. See our editorial and medical review policies for details.",
  },
  {
    q: "Is WellMe free to use?",
    a: "Yes. All articles, guides, and health calculators on WellMe are completely free. We're supported by responsible advertising and never charge readers.",
  },
  {
    q: "Can I trust the health calculators?",
    a: "Our calculators use published formulas (Mifflin-St Jeor for BMR, WHO BMI cutoffs, etc.) and are designed for general educational use. They are not a substitute for personalised guidance from a doctor or dietitian.",
  },
  {
    q: "How often do you publish new articles?",
    a: "We publish new evidence-based articles multiple times per week, and continuously update older articles as new research emerges.",
  },
];

function SectionHeader({ title, href, center }: { title: string; href?: string; center?: boolean }) {
  return (
    <div className={`mb-6 flex items-end ${center ? "justify-center" : "justify-between"}`}>
      <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
      {href && (
        <Link to={href} className="text-sm text-emerald-700 font-medium hover:underline">
          View all →
        </Link>
      )}
    </div>
  );
}

function ArticleCard({ article: a }: { article: Article }) {
  return (
    <Link
      to="/articles/$slug"
      params={{ slug: a.slug }}
      className="group rounded-xl border overflow-hidden bg-card hover:shadow-md transition"
    >
      {a.cover && (
        <img src={a.cover} alt={a.title} className="h-44 w-full object-cover" loading="lazy" />
      )}
      <div className="p-5">
        <span className="text-[11px] font-semibold text-emerald-700 uppercase">{a.category}</span>
        <h3 className="mt-1 font-semibold leading-snug group-hover:text-emerald-700">{a.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{a.description}</p>
        <div className="mt-3 text-xs text-muted-foreground">
          {a.readingTime} min read ·{" "}
          {new Date(a.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
        </div>
      </div>
    </Link>
  );
}
