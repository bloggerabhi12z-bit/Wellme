import { Link, useNavigate } from "@tanstack/react-router";
import { useState, type ReactNode, type FormEvent } from "react";
import { CATEGORIES } from "@/data/articles";

const primaryNav = [
  { to: "/", label: "Home" },
  { to: "/articles", label: "Articles" },
  { to: "/calculators", label: "Calculators" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const activeCategories = CATEGORIES.filter((c) => c.slug !== "wellness").slice(0, 6);

export function SiteLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  function onSearch(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    navigate({ to: "/search", search: { q: query } });
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <header className="border-b bg-background/80 backdrop-blur sticky top-0 z-40">
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg tracking-tight shrink-0">
            <span className="inline-block h-8 w-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600" />
            WellMe
          </Link>
          <nav aria-label="Primary" className="hidden md:flex items-center gap-5 text-sm ml-2">
            {primaryNav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-muted-foreground hover:text-foreground transition-colors"
                activeProps={{ className: "text-foreground font-medium" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <form onSubmit={onSearch} role="search" className="ml-auto hidden sm:flex items-center">
            <label htmlFor="site-search" className="sr-only">Search WellMe</label>
            <input
              id="site-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search health topics…"
              className="h-9 w-56 rounded-l-md border border-r-0 px-3 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              className="h-9 rounded-r-md bg-emerald-600 px-3 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Search
            </button>
          </form>
        </div>
        <div className="hidden md:block border-t bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-2 flex flex-wrap gap-x-5 gap-y-1 text-xs">
            {activeCategories.map((c) => (
              <Link
                key={c.slug}
                to="/category/$slug"
                params={{ slug: c.slug }}
                className="text-muted-foreground hover:text-emerald-700 uppercase tracking-wide font-semibold"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t bg-muted/30 mt-16">
        <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-4 text-sm">
          <div>
            <div className="font-bold text-base mb-2">WellMe</div>
            <p className="text-muted-foreground">
              Evidence-based health, fitness, nutrition, and wellness guidance you can trust.
            </p>
          </div>
          <div>
            <div className="font-semibold mb-2">Categories</div>
            <ul className="space-y-1 text-muted-foreground">
              {activeCategories.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link to="/category/$slug" params={{ slug: c.slug }} className="hover:text-foreground">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li><Link to="/articles" className="hover:text-foreground">All articles</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Company</div>
            <ul className="space-y-1 text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">About us</Link></li>
              <li><Link to="/authors" className="hover:text-foreground">Authors</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><Link to="/editorial-policy" className="hover:text-foreground">Editorial policy</Link></li>
              <li><Link to="/medical-review-policy" className="hover:text-foreground">Medical review</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Legal</div>
            <ul className="space-y-1 text-muted-foreground">
              <li><Link to="/privacy-policy" className="hover:text-foreground">Privacy Policy</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-foreground">Cookie Policy</Link></li>
              <li><Link to="/terms" className="hover:text-foreground">Terms of Service</Link></li>
              <li><Link to="/disclaimer" className="hover:text-foreground">Medical Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground flex flex-wrap justify-between gap-2">
            <span>© {new Date().getFullYear()} WellMe. All rights reserved.</span>
            <span>Content is informational and not a substitute for medical advice.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
