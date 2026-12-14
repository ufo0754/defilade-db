import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/about", {
  title: "About",
  description: "Learn about Defilade DB, an independent companion site for the Steam game Defilade, and how its browser tools and community links work.",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-4">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>
        About {SITE_CONFIG.name}
      </h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} is an independent, free tactical companion and database for the Steam RTS game <strong>Defilade</strong> (by RBGames, App ID {SITE_CONFIG.steamAppId}). All interactive tools run locally in your browser with zero login required, and all community mod links route directly to official author-maintained Nexus Mods pages.
      </p>
    </div>
  );
}
