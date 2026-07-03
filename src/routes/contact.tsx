import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "../components/site/SiteLayout";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact WellMe — Feedback, Corrections & Partnerships" },
      {
        name: "description",
        content:
          "Get in touch with the WellMe team. Send feedback, request corrections, or ask about editorial and partnership opportunities.",
      },
      { property: "og:title", content: "Contact WellMe" },
      { property: "og:description", content: "Send feedback, corrections, or partnership requests." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-4 py-14">
        <h1 className="text-3xl md:text-4xl font-bold">Contact us</h1>
        <p className="mt-3 text-muted-foreground">
          Questions, feedback, corrections, or partnership ideas — we would love to hear from you.
          Email us directly at{" "}
          <a href="mailto:hello@wellme.in" className="text-emerald-700 font-medium">
            hello@wellme.in
          </a>{" "}
          or use the form below.
        </p>

        {sent ? (
          <div className="mt-8 rounded-lg border bg-emerald-50 p-6 text-emerald-900">
            <div className="font-semibold">Thanks for reaching out!</div>
            <p className="text-sm mt-1">We'll get back to you as soon as we can.</p>
          </div>
        ) : (
          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium">Name</label>
              <input
                required
                id="name"
                className="mt-1 w-full rounded-md border px-3 py-2 bg-background"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium">Email</label>
              <input
                required
                id="email"
                type="email"
                className="mt-1 w-full rounded-md border px-3 py-2 bg-background"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium">Message</label>
              <textarea
                required
                id="message"
                rows={5}
                className="mt-1 w-full rounded-md border px-3 py-2 bg-background"
              />
            </div>
            <button
              type="submit"
              className="rounded-md bg-emerald-600 px-5 py-2.5 text-white font-medium hover:bg-emerald-700 transition"
            >
              Send message
            </button>
          </form>
        )}
      </div>
    </SiteLayout>
  );
}
