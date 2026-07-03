import { useState } from "react";

export function ArticleToolbar({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  function share(platform: "twitter" | "facebook" | "linkedin" | "whatsapp") {
    const shareUrl = typeof window !== "undefined" ? window.location.href : url;
    const t = encodeURIComponent(title);
    const u = encodeURIComponent(shareUrl);
    const map: Record<string, string> = {
      twitter: `https://twitter.com/intent/tweet?text=${t}&url=${u}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      whatsapp: `https://api.whatsapp.com/send?text=${t}%20${u}`,
    };
    window.open(map[platform], "_blank", "noopener,noreferrer,width=600,height=520");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  function printPage() {
    window.print();
  }

  const btn =
    "inline-flex items-center justify-center h-9 px-3 rounded-md border text-xs font-medium hover:bg-accent transition-colors";

  return (
    <div className="flex flex-wrap gap-2 print:hidden" aria-label="Share and utilities">
      <button type="button" onClick={() => share("twitter")} className={btn}>Share on X</button>
      <button type="button" onClick={() => share("facebook")} className={btn}>Facebook</button>
      <button type="button" onClick={() => share("linkedin")} className={btn}>LinkedIn</button>
      <button type="button" onClick={() => share("whatsapp")} className={btn}>WhatsApp</button>
      <button type="button" onClick={copyLink} className={btn} aria-live="polite">
        {copied ? "Copied!" : "Copy link"}
      </button>
      <button type="button" onClick={printPage} className={btn}>Print</button>
    </div>
  );
}
