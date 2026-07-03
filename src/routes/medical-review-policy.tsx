import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";

export const Route = createFileRoute("/medical-review-policy")({
  head: () => ({
    meta: [
      { title: "Medical Review Policy — WellMe" },
      { name: "description", content: "How WellMe reviews medical content, who reviews it, and how you can verify their credentials." },
    ],
    links: [{ rel: "canonical", href: "/medical-review-policy" }],
  }),
  component: () => (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-12 prose prose-neutral">
        <h1>Medical Review Policy</h1>
        <p><em>Last updated: {new Date().getFullYear()}</em></p>
        <p>
          WellMe treats health information as a responsibility. Any article that discusses a medical
          condition, treatment, symptom, medication, supplement, or diagnostic topic is reviewed by a
          qualified healthcare professional before publication.
        </p>
        <h2>Who reviews our content</h2>
        <p>Reviewers include licensed physicians, registered dietitians, and other credentialed
        healthcare professionals. Each reviewer's name and credentials appear on the article page and
        on their author profile.</p>
        <h2>What reviewers check</h2>
        <ul>
          <li>Medical accuracy of every claim</li>
          <li>Whether guidance reflects current best practice</li>
          <li>Appropriate disclaimers and safety information</li>
          <li>Sources cited are authoritative and used correctly</li>
        </ul>
        <h2>What we do not do</h2>
        <p>WellMe does <strong>not</strong> provide medical diagnosis or treatment. Content is
        educational. Always consult a qualified healthcare professional for your personal situation.</p>
        <h2>Report a concern</h2>
        <p>If you believe an article contains a medical error, email us at{" "}
          <a href="mailto:hello@wellme.in">hello@wellme.in</a> and we will investigate promptly.</p>
      </article>
    </SiteLayout>
  ),
});
