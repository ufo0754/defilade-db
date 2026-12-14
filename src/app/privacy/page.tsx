import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/privacy", {
  title: "Privacy Policy",
  description: "See how Defilade DB stores your theme preferences in the browser and how analytics and advertising cookies may be used.",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-4">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>
        Privacy Policy
      </h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} does not require user accounts or collect personal passwords. Theme preferences are stored locally in your browser via <code>localStorage</code>. We may use privacy-respecting analytics (Google Analytics 4) and third-party advertising cookies (such as Google AdSense) to keep the site free.
      </p>
    </div>
  );
}
