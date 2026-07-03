import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About WellMe — Our Mission & Editorial Standards" },
      {
        name: "description",
        content:
          "WellMe is an evidence-first health and fitness publication. Learn about our mission, editorial standards, and the team behind our guides.",
      },
      { property: "og:title", content: "About WellMe" },
      { property: "og:description", content: "Our mission and editorial standards." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function About() {
  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-14 prose prose-neutral">
        <h1>About WellMe</h1>
        <p className="lead text-lg text-muted-foreground">
          WellMe is an independent health and fitness publication built on one simple idea:
          reliable wellness advice should be free, clear, and grounded in evidence.
        </p>

        <h2>Our mission</h2>
        <p>
          We help everyday people build sustainable habits around movement, nutrition, sleep, and
          mental well-being — without hype, extreme diets, or celebrity-endorsed shortcuts. Every
          article is written to answer a real question a real person is asking.
        </p>

        <h2>Editorial standards</h2>
        <ul>
          <li>Guidance is grounded in peer-reviewed research and reputable health organizations.</li>
          <li>Articles are reviewed and updated regularly to reflect current science.</li>
          <li>We clearly label the difference between "what the evidence shows" and opinion.</li>
          <li>We disclose affiliate relationships and never let sponsors dictate coverage.</li>
        </ul>

        <h2>Who we are</h2>
        <p>
          WellMe is produced by a small editorial team with backgrounds in health journalism,
          strength coaching, and clinical nutrition. Our goal is to translate solid science into
          steps you can take today.
        </p>

        <h2>Get in touch</h2>
        <p>
          Have a question, correction, or story idea? Visit our{" "}
          <a href="/contact">contact page</a> — we read every message.
        </p>
      </article>
    </SiteLayout>
  );
}
