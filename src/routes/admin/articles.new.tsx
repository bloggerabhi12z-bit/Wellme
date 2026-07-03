import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createArticle } from "@/lib/article-api";

type SectionType = "p" | "h2" | "h3" | "ul" | "quote";

interface Section {
  type: SectionType;
  content: string;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .substring(0, 60);
}

function today() {
  return new Date().toISOString().split("T")[0];
}

export const Route = createFileRoute("/admin/articles/new")({
  component: NewArticlePage,
});

function NewArticlePage() {
  const navigate = useNavigate();
  const [adminKey, setAdminKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Nutrition");
  const [readingTime, setReadingTime] = useState(5);
  const [publishedAt, setPublishedAt] = useState(today());
  const [author, setAuthor] = useState("WellMe Editorial Team");
  const [cover, setCover] = useState("");
  const [keywords, setKeywords] = useState("");
  const [sections, setSections] = useState<Section[]>([{ type: "p", content: "" }]);

  useEffect(() => {
    const key = localStorage.getItem("wellme_admin_key");
    if (!key) {
      navigate({ to: "/admin/login" });
    } else {
      setAdminKey(key);
    }
  }, [navigate]);

  function addSection(type: SectionType) {
    setSections((prev) => [...prev, { type, content: "" }]);
  }

  function updateSection(index: number, patch: Partial<Section>) {
    setSections((prev) => prev.map((s, i) => (i === index ? { ...s, ...patch } : s)));
  }

  function removeSection(index: number) {
    setSections((prev) => prev.filter((_, i) => i !== index));
  }

  function moveSection(index: number, dir: -1 | 1) {
    const newIndex = index + dir;
    if (newIndex < 0 || newIndex >= sections.length) return;
    setSections((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(newIndex, 0, moved);
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!slug.match(/^[a-z0-9-]+$/)) {
      alert("Slug must contain only lowercase letters, numbers, and hyphens.");
      return;
    }
    const mappedSections = sections.map((s) => {
      if (s.type === "ul") {
        return { type: "ul", items: s.content.split("\n").map((l) => l.trim()).filter(Boolean) };
      }
      return { type: s.type, text: s.content };
    });
    setLoading(true);
    try {
      await createArticle({
        data: {
          adminKey,
          slug,
          title,
          description,
          category: category as any,
          reading_time: readingTime,
          published_at: publishedAt,
          author,
          cover: cover || null,
          keywords: keywords.split(",").map((k) => k.trim()).filter(Boolean),
          sections: mappedSections as any,
        },
      });
      navigate({ to: "/admin/articles" });
    } catch (err: any) {
      alert(err?.message || "Failed to create article");
    } finally {
      setLoading(false);
    }
  }

  if (!adminKey) return null;

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">WellMe Admin</h1>
          <Link to="/admin/articles">
            <Button variant="outline" size="sm">← Back to Articles</Button>
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>New Article</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (!slug || slug === slugify(title)) {
                        setSlug(slugify(e.target.value));
                      }
                    }}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Slug</Label>
                  <Input
                    value={slug}
                    onChange={(e) => setSlug(slugify(e.target.value))}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Nutrition">Nutrition</SelectItem>
                      <SelectItem value="Fitness">Fitness</SelectItem>
                      <SelectItem value="Wellness">Wellness</SelectItem>
                      <SelectItem value="Mental Health">Mental Health</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Reading Time (min)</Label>
                  <Input
                    type="number"
                    min={1}
                    max={120}
                    value={readingTime}
                    onChange={(e) => setReadingTime(Number(e.target.value))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Published Date</Label>
                  <Input
                    type="date"
                    value={publishedAt}
                    onChange={(e) => setPublishedAt(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Author</Label>
                  <Input value={author} onChange={(e) => setAuthor(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Cover Image URL</Label>
                  <Input
                    value={cover}
                    onChange={(e) => setCover(e.target.value)}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Keywords (comma-separated)</Label>
                <Input
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder="protein, muscle building, diet"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Sections</Label>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" size="sm" onClick={() => addSection("p")}>
                      + Paragraph
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => addSection("h2")}>
                      + H2
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => addSection("h3")}>
                      + H3
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => addSection("ul")}>
                      + List
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => addSection("quote")}>
                      + Quote
                    </Button>
                  </div>
                </div>

                {sections.map((s, i) => (
                  <div key={i} className="border rounded-lg p-3 bg-white space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase text-muted-foreground">
                        {s.type === "p" ? "Paragraph" : s.type === "ul" ? "Bullet List" : s.type === "quote" ? "Quote" : s.type.toUpperCase()}
                      </span>
                      <div className="flex gap-1">
                        <Button type="button" variant="ghost" size="sm" onClick={() => moveSection(i, -1)} disabled={i === 0}>↑</Button>
                        <Button type="button" variant="ghost" size="sm" onClick={() => moveSection(i, 1)} disabled={i === sections.length - 1}>↓</Button>
                        <Button type="button" variant="ghost" size="sm" className="text-red-600" onClick={() => removeSection(i)}>×</Button>
                      </div>
                    </div>
                    <Textarea
                      value={s.content}
                      onChange={(e) => updateSection(i, { content: e.target.value })}
                      rows={s.type === "ul" ? 4 : 3}
                      placeholder={s.type === "ul" ? "One item per line" : "Enter content..."}
                      required
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Button type="submit" disabled={loading}>
                  {loading ? "Publishing..." : "Publish Article"}
                </Button>
                <Link to="/admin/articles">
                  <Button type="button" variant="outline">Cancel</Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
