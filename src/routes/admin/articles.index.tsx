import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getArticles, deleteArticle } from "@/lib/article-api";

export const Route = createFileRoute("/admin/articles/")({
  loader: async () => {
    const articles = await getArticles();
    return { articles };
  },
  component: AdminArticles,
});

function AdminArticles() {
  const navigate = useNavigate();
  const { articles } = Route.useLoaderData();
  const [adminKey, setAdminKey] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    const key = localStorage.getItem("wellme_admin_key");
    if (!key) {
      navigate({ to: "/admin/login" });
    } else {
      setAdminKey(key);
    }
  }, [navigate]);

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this article?")) return;
    setDeleting(id);
    try {
      await deleteArticle({ data: { id, adminKey } });
      window.location.reload();
    } catch (err: any) {
      alert(err?.message || "Failed to delete");
    } finally {
      setDeleting(null);
    }
  }

  if (!adminKey) return null;

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">WellMe Admin</h1>
          <div className="flex items-center gap-3">
            <Link to="/admin/articles/new">
              <Button size="sm">+ New Article</Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                localStorage.removeItem("wellme_admin_key");
                navigate({ to: "/admin/login" });
              }}
            >
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Articles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="pb-2 pr-4">Title</th>
                    <th className="pb-2 pr-4">Category</th>
                    <th className="pb-2 pr-4">Date</th>
                    <th className="pb-2 pr-4">Slug</th>
                    <th className="pb-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {articles.map((a: any) => (
                    <tr key={a.id} className="border-b last:border-b-0">
                      <td className="py-3 pr-4 font-medium">{a.title}</td>
                      <td className="py-3 pr-4">{a.category}</td>
                      <td className="py-3 pr-4">{a.published_at}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{a.slug}</td>
                      <td className="py-3 text-right">
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(a.id)}
                          disabled={deleting === a.id}
                        >
                          {deleting === a.id ? "Deleting..." : "Delete"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
