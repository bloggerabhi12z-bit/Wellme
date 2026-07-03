import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";

export const Route = createFileRoute("/cookie-policy")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — WellMe" },
      { name: "description", content: "How WellMe uses cookies and similar technologies." },
    ],
    links: [{ rel: "canonical", href: "/cookie-policy" }],
  }),
  component: () => (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-12 prose prose-neutral">
        <h1>Cookie Policy</h1>
        <p><em>Last updated: {new Date().getFullYear()}</em></p>
        <p>This Cookie Policy explains how WellMe ("we", "us") uses cookies and similar technologies
        when you visit wellme.in.</p>
        <h2>What cookies we use</h2>
        <ul>
          <li><strong>Essential cookies</strong> — required for the site to function.</li>
          <li><strong>Analytics cookies</strong> — help us understand how visitors use the site (e.g. Google Analytics). These are anonymised.</li>
          <li><strong>Advertising cookies</strong> — set by Google AdSense and its partners to show relevant ads and measure performance. See{" "}
            <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google's ads policy</a>.</li>
        </ul>
        <h2>Your choices</h2>
        <p>You can control cookies through your browser settings and, for personalised ads, through{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a> or{" "}
          <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info</a>.</p>
        <h2>Contact</h2>
        <p>Questions? Email <a href="mailto:hello@wellme.in">hello@wellme.in</a>.</p>
      </article>
    </SiteLayout>
  ),
});
