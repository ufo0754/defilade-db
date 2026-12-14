import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/terms", {
  title: "Terms of Service",
  description: "Read the terms for using Defilade DB, including its independent fan status, trademark notice and limitations of its guides.",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-4">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>
        Terms of Service
      </h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} is an unofficial fan companion site not affiliated with or endorsed by RBGames. All game trademarks belong to their respective owners. Tools and guides are provided &ldquo;as is&rdquo; for informational purposes.
      </p>
    </div>
  );
}
