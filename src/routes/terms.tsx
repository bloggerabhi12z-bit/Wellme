import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";

export const Route = createFileRoute("/terms")({
  component: Terms,
  head: () => ({
    meta: [
      { title: "Terms of Service — WellMe" },
      {
        name: "description",
        content: "The terms and conditions that govern your use of the WellMe website.",
      },
      { property: "og:title", content: "Terms of Service — WellMe" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
});

function Terms() {
  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-14 prose prose-neutral">
        <h1>Terms of Service</h1>
        <p className="text-muted-foreground">Last updated: July 2026.</p>

        <h2>Acceptance of terms</h2>
        <p>
          By accessing or using WellMe, you agree to these terms. If you do not agree, please
          discontinue use of the site.
        </p>

        <h2>Use of content</h2>
        <p>
          All content on WellMe — text, images, graphics, and code — is protected by copyright
          and belongs to WellMe or its licensors. You may share links to our articles and quote
          short excerpts with attribution. You may not republish full articles without prior
          written permission.
        </p>

        <h2>No medical advice</h2>
        <p>
          Content on WellMe is educational and does not constitute medical advice. See our{" "}
          <a href="/disclaimer">medical disclaimer</a> for details.
        </p>

        <h2>External links</h2>
        <p>
          We link to external sites we believe are useful, but we are not responsible for their
          content, accuracy, or privacy practices.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          WellMe is provided "as is" without warranties of any kind. To the fullest extent
          permitted by law, we are not liable for any indirect, incidental, or consequential
          damages arising from your use of the site.
        </p>

        <h2>Changes</h2>
        <p>
          We may modify these terms at any time. Continued use of WellMe after changes indicates
          acceptance of the revised terms.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms? Email <a href="mailto:hello@wellme.in">hello@wellme.in</a>.
        </p>
      </article>
    </SiteLayout>
  );
}
