import type { ArticleSection } from "@/data/articles";
import { headingId } from "@/lib/articles";

export function ArticleContent({ sections }: { sections: ArticleSection[] }) {
  return (
    <div className="prose prose-neutral max-w-none mt-8 space-y-5 text-[17px] leading-relaxed">
      {sections.map((s, i) => {
        switch (s.type) {
          case "p":
            return <p key={i}>{s.text}</p>;
          case "h2":
            return (
              <h2 key={i} id={headingId(s.text)} className="text-2xl font-bold mt-10 scroll-mt-24">
                {s.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} id={headingId(s.text)} className="text-xl font-semibold mt-6 scroll-mt-24">
                {s.text}
              </h3>
            );
          case "h4":
            return <h4 key={i} className="text-lg font-semibold mt-4">{s.text}</h4>;
          case "ul":
            return (
              <ul key={i} className="list-disc pl-6 space-y-1">
                {s.items.map((it, j) => <li key={j}>{it}</li>)}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal pl-6 space-y-1">
                {s.items.map((it, j) => <li key={j}>{it}</li>)}
              </ol>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-4 border-emerald-500 pl-4 italic text-muted-foreground"
              >
                {s.text}
              </blockquote>
            );
          case "image":
            return (
              <figure key={i} className="my-6">
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  className="w-full rounded-xl object-cover"
                />
                {s.caption && (
                  <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                    {s.caption}
                  </figcaption>
                )}
              </figure>
            );
          case "callout": {
            const styles = {
              tip: "border-emerald-300 bg-emerald-50 text-emerald-900",
              warning: "border-amber-300 bg-amber-50 text-amber-900",
              note: "border-sky-300 bg-sky-50 text-sky-900",
            }[s.variant];
            const label = { tip: "Tip", warning: "Warning", note: "Note" }[s.variant];
            return (
              <aside key={i} className={`rounded-lg border-l-4 p-4 ${styles}`}>
                <strong className="block text-sm font-semibold uppercase tracking-wide">
                  {label}
                </strong>
                <p className="mt-1 text-[16px] leading-relaxed">{s.text}</p>
              </aside>
            );
          }
          case "youtube":
            return (
              <div key={i} className="aspect-video my-6 overflow-hidden rounded-xl bg-muted">
                <iframe
                  src={`https://www.youtube.com/embed/${s.id}`}
                  title={s.title ?? "YouTube video"}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            );
          case "table":
            return (
              <div key={i} className="my-6 overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-muted">
                      {s.headers.map((h, j) => (
                        <th key={j} className="border px-3 py-2 text-left font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.rows.map((row, r) => (
                      <tr key={r} className="even:bg-muted/30">
                        {row.map((cell, c) => (
                          <td key={c} className="border px-3 py-2">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
