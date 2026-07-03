import { useEffect, useRef } from "react";

// Disqus embed — set your Disqus shortname below (from disqus.com admin).
// Leave empty to hide the widget until configured.
const DISQUS_SHORTNAME = ""; // e.g. "wellme-in"

interface Props {
  identifier: string;
  title: string;
  url: string;
}

interface DisqusPage {
  page: { url: string; identifier: string; title: string };
}

declare global {
  interface Window {
    DISQUS?: {
      reset: (options: { reload: boolean; config: (this: DisqusPage) => void }) => void;
    };
    disqus_config?: (this: DisqusPage) => void;
  }
}

export function DisqusComments({ identifier, title, url }: Props) {
  const loaded = useRef(false);

  useEffect(() => {
    if (!DISQUS_SHORTNAME) return;

    function config(this: DisqusPage) {
      this.page.url = url;
      this.page.identifier = identifier;
      this.page.title = title;
    }

    if (window.DISQUS && loaded.current) {
      window.DISQUS.reset({ reload: true, config });
      return;
    }

    window.disqus_config = config;
    const s = document.createElement("script");
    s.src = `https://${DISQUS_SHORTNAME}.disqus.com/embed.js`;
    s.setAttribute("data-timestamp", String(+new Date()));
    s.async = true;
    document.body.appendChild(s);
    loaded.current = true;
  }, [identifier, title, url]);

  if (!DISQUS_SHORTNAME) {
    return (
      <div className="rounded-lg border bg-muted/30 p-6 text-sm text-muted-foreground text-center">
        Comments will appear here once Disqus is connected. Add your Disqus shortname in{" "}
        <code className="font-mono">src/components/site/DisqusComments.tsx</code>.
      </div>
    );
  }

  return <div id="disqus_thread" />;
}
