import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";

export const Route = createFileRoute("/editorial-policy")({
  head: () => ({
    meta: [
      { title: "Editorial Policy — WellMe" },
      { name: "description", content: "How WellMe researches, writes, edits, updates and fact-checks every article." },
    ],
    links: [{ rel: "canonical", href: "/editorial-policy" }],
  }),
  component: () => (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-12 prose prose-neutral">
        <h1>Editorial Policy</h1>
        <p><em>Last updated: {new Date().getFullYear()}</em></p>
        <p>
          WellMe's mission is to make science-backed health, fitness, and wellness guidance
          accessible to everyone. Every article on WellMe follows the standards below.
        </p>
        <h2>Sourcing</h2>
        <p>We prioritise peer-reviewed research and guidance from recognised institutions such as the
        World Health Organization (WHO), U.S. National Institutes of Health (NIH), Centers for Disease
        Control and Prevention (CDC), NHS, and the Cochrane Library. Popular sources and personal
        opinion are never used as primary evidence for medical claims.</p>
        <h2>Writing & editing</h2>
        <p>Articles are written by trained health writers, edited by a senior editor, and — for medical
        topics — reviewed by qualified healthcare professionals before publication.</p>
        <h2>Fact-checking</h2>
        <p>Every claim of fact is checked against its primary source. Studies are read in full, not
        summarised from press releases. When evidence is limited or mixed, we say so clearly.</p>
        <h2>Updates & corrections</h2>
        <p>Articles show a "Last updated" date. We revisit content at least once a year and update
        immediately when significant new research or guidelines are published. Corrections are made
        transparently — meaningful changes are noted.</p>
        <h2>Editorial independence</h2>
        <p>Advertising, sponsorships and affiliate relationships never influence our editorial
        recommendations. Any commercial relationship affecting content is disclosed on the page.</p>
        <h2>Contact</h2>
        <p>Spotted an error? Email <a href="mailto:hello@wellme.in">hello@wellme.in</a>.</p>
      </article>
    </SiteLayout>
  ),
});
