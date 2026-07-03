import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";

export const Route = createFileRoute("/disclaimer")({
  component: Disclaimer,
  head: () => ({
    meta: [
      { title: "Medical Disclaimer — WellMe" },
      {
        name: "description",
        content:
          "WellMe content is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.",
      },
      { property: "og:title", content: "Medical Disclaimer — WellMe" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/disclaimer" },
    ],
    links: [{ rel: "canonical", href: "/disclaimer" }],
  }),
});

function Disclaimer() {
  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-14 prose prose-neutral">
        <h1>Medical disclaimer</h1>
        <p>
          The information provided by WellMe is for general informational and educational purposes
          only. It is not intended as, and shall not be understood or construed as, professional
          medical advice, diagnosis, or treatment.
        </p>
        <p>
          Always seek the advice of your physician or other qualified health provider with any
          questions you may have regarding a medical condition or treatment, and before
          undertaking a new health-care regimen. Never disregard professional medical advice or
          delay seeking it because of something you have read on WellMe.
        </p>
        <p>
          Reliance on any information provided by WellMe, its authors, or others appearing on the
          site is solely at your own risk.
        </p>
        <p>
          In the case of a medical emergency, call your doctor or emergency services immediately.
        </p>
      </article>
    </SiteLayout>
  );
}
