import { pageMetadata } from "@/lib/page-metadata";
import { ExternalLink } from "lucide-react";

export const metadata = pageMetadata("/patch-notes-fixes", {
  title: "Defilade Patch Notes (2026): Dec 15 Early Access Launch & Steam Demo",
  description:
    "Track Defilade (Steam App 5246700) Early Access launch updates (Dec 15, 2026), public Steam Demo notes, and direct official Steam Patch News & SteamDB history links.",
});

export default function PatchNotesPage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Steam App ID 5246700 · RBGames
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Patch Notes &amp; Early Access Launch
        </h1>
      </div>

      <section className="rounded-[24px] border p-6 space-y-3" style={cardStyle}>
        <p className="text-xs font-semibold text-[#30d158]">
          Early Access Launch · December 15, 2026
        </p>
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          Steam Early Access &amp; Public Demo Notes
        </h2>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Defilade transitions from its popular public Steam Demo (West vs East village skirmish) into Steam Early Access on December 15, 2026, expanding playable factions (West, East, Rebels), destructible environments, trench logistics, and mod support. All official patches download automatically via the Steam client.
        </p>
        <div className="flex flex-wrap gap-2.5 pt-2">
          <a
            href="https://store.steampowered.com/news/app/5246700"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition hover:opacity-85"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          >
            Official Steam Patch News <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://steamdb.info/app/5246700/patchnotes/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition hover:opacity-85"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          >
            SteamDB Patch History <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
