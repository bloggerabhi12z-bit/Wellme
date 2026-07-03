// Newsletter signup — wired for a third-party provider (Mailchimp or ConvertKit).
// Drop your form action URL below and it will post directly to the provider.
//
// Mailchimp: from your list's signup form → Actions → "Create signup form"
//   copy the <form action="…"> URL.
// ConvertKit: in your form's Embed panel → "HTML" tab → copy the action URL.

const NEWSLETTER_ACTION_URL = ""; // e.g. "https://wellme.us1.list-manage.com/subscribe/post?u=xxx&id=yyy"

export function NewsletterSignup({ compact = false }: { compact?: boolean }) {
  const isConfigured = NEWSLETTER_ACTION_URL.length > 0;

  return (
    <section
      className={
        compact
          ? "rounded-2xl border bg-card p-6"
          : "mx-auto max-w-4xl rounded-3xl border bg-gradient-to-br from-emerald-50 to-teal-50 p-8 md:p-12 text-center"
      }
      aria-labelledby="newsletter-heading"
    >
      <h2 id="newsletter-heading" className={compact ? "text-xl font-bold" : "text-2xl md:text-3xl font-bold"}>
        Join 10,000+ readers getting weekly health tips
      </h2>
      <p className="mt-2 text-muted-foreground">
        One evidence-based email each Sunday. No spam. Unsubscribe anytime.
      </p>
      <form
        action={isConfigured ? NEWSLETTER_ACTION_URL : undefined}
        method="post"
        target="_blank"
        noValidate
        className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        onSubmit={(e) => {
          if (!isConfigured) {
            e.preventDefault();
            alert("Newsletter is not configured yet. Add your Mailchimp / ConvertKit form URL in src/components/site/NewsletterSignup.tsx.");
          }
        }}
      >
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          type="email"
          name="EMAIL"
          required
          placeholder="you@example.com"
          className="flex-1 h-11 rounded-md border px-3 bg-background focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          type="submit"
          className="h-11 rounded-md bg-emerald-600 px-5 font-medium text-white hover:bg-emerald-700"
        >
          Subscribe
        </button>
      </form>
      <p className="mt-3 text-xs text-muted-foreground">
        By subscribing you agree to our <a href="/privacy-policy" className="underline">Privacy Policy</a>.
      </p>
    </section>
  );
}
