import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";

export const Route = createFileRoute("/privacy-policy")({
  component: Privacy,
  head: () => ({
    meta: [
      { title: "Privacy Policy — WellMe" },
      {
        name: "description",
        content:
          "How WellMe collects, uses, and protects your information, including cookies, analytics, and advertising.",
      },
      { property: "og:title", content: "Privacy Policy — WellMe" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy-policy" },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
});

function Privacy() {
  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-14 prose prose-neutral">
        <h1>Privacy Policy</h1>
        <p className="text-muted-foreground">
          This page is maintained by the WellMe editorial team and explains how WellMe handles
          your information. Last updated: July 2026.
        </p>

        <h2>Information we collect</h2>
        <p>
          When you visit WellMe, we collect standard log information (IP address, browser type,
          pages visited, referring URL, timestamps) and, when you submit our contact form, the
          name, email, and message you provide.
        </p>

        <h2>Cookies</h2>
        <p>
          We use cookies to remember preferences, measure site usage, and (where applicable) to
          personalise ads. You can disable cookies in your browser settings, though some parts of
          the site may not work as expected.
        </p>

        <h2>Analytics</h2>
        <p>
          We may use analytics tools such as Google Analytics to understand how visitors use the
          site. These tools may set their own cookies and process data according to their own
          privacy policies.
        </p>

        <h2>Advertising and Google AdSense</h2>
        <p>
          WellMe may display ads through Google AdSense and other advertising partners. Third
          party vendors, including Google, use cookies to serve ads based on a user's prior
          visits to this and other websites. Google's use of advertising cookies enables it and
          its partners to serve ads to our users based on their visit to our site and other sites
          on the Internet.
        </p>
        <p>
          Users may opt out of personalised advertising by visiting{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noreferrer noopener">
            Google Ads Settings
          </a>{" "}
          or{" "}
          <a href="https://www.aboutads.info" target="_blank" rel="noreferrer noopener">
            aboutads.info
          </a>
          .
        </p>

        <h2>Data sharing</h2>
        <p>
          We do not sell personal information. We share data only with the service providers
          required to operate the site (hosting, analytics, advertising, email) and when legally
          required.
        </p>

        <h2>Your rights</h2>
        <p>
          Depending on your location, you may have the right to access, correct, delete, or
          restrict our use of your personal data. To make a request, email{" "}
          <a href="mailto:hello@wellme.in">hello@wellme.in</a>.
        </p>

        <h2>Children</h2>
        <p>WellMe is not directed to children under 13 and we do not knowingly collect data from them.</p>

        <h2>Changes to this policy</h2>
        <p>We may update this policy from time to time. The date at the top will reflect the latest revision.</p>
      </article>
    </SiteLayout>
  );
}
