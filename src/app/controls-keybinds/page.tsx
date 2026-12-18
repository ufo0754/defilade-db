import { buildPageJsonLd } from "@/lib/page-jsonld";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";

export const metadata = pageMetadata("/controls-keybinds", {
  title: "Defilade Controls, Squad Splitting & Keybinds Guide",
  description:
    "Quick reference for Defilade RTS controls: unit selection, H Stop Order (v0.1.249), SPACE tactical pause, creating custom Alpha/Bravo sub-teams, and F9 DefiladeSE mod menu shortcut.",
});

const PAGE_LD = buildPageJsonLd({
  path: "/controls-keybinds",
  name: "Controls, Squad Splitting & Keybinds",
  description:
    "Defilade RTS controls including LMB/RMB commands, H Stop Order (added in v0.1.249), SPACE tactical pause, squad splitting, and F9 DefiladeSE mod menu.",
  lastReviewed: "2026-12-18",
  citations: [
    "https://store.steampowered.com/news/app/5246700/view/268690734545109372",
  ],
});

const KEYS = [
  { key: "LMB", action: "Select Units / Drag Box", detail: "Click an individual squad icon or drag across the battlefield to select multiple units." },
  { key: "RMB", action: "Move / Attack / Interact", detail: "Issue movement orders, target enemy squads or armor, and enter buildings/trenches." },
  { key: "H", action: "Stop & Hold Order (v0.1.249)", detail: "Added in Patch v0.1.249: select men, squads, or vehicles and press H to stop immediately and hold position (customizable on the HOTKEYS page)." },
  { key: "SPACE", action: "Single-Player Tactical Pause", detail: "Freeze solo battles to issue squad orders, place trenches/wire/walls, and call Frontlines reserves (v0.1.249)." },
  { key: "Create Team", action: "Split Starting Squads", detail: "Select a unit icon, choose a sub-team designation (e.g. Alpha), and click Create Team in the lower-left UI panel." },
  { key: "F9", action: "DefiladeSE Mod Menu", detail: "Opens the in-game Mod Configuration Menu when Defilade Script Extender (DefiladeSE) is installed." },
];

export default function ControlsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_LD) }}
      />
      <div className="space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Controls &amp; Commands · Updated for v0.1.249 (Dec 18, 2026)
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Controls, Squad Splitting &amp; Keybinds
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Essential RTS shortcuts including the{" "}
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109372" target="_blank" rel="noopener noreferrer">
            v0.1.249
          </a>{" "}
          Stop Order (<code>H</code>), renamed <code>REVERSE</code> keybind on the HOTKEYS page, and squad splitting.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {KEYS.map((item) => (
          <div
            key={item.key}
            className="flex items-start gap-3.5 rounded-[22px] border p-5"
            style={{
              backgroundColor: "var(--ap-surface)",
              borderColor: "var(--ap-border)",
            }}
          >
            <kbd
              className="min-w-[60px] rounded-lg border px-2.5 py-1.5 text-center text-xs font-bold"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: "var(--ap-border)",
                color: "var(--ap-accent)",
              }}
            >
              {item.key}
            </kbd>
            <div className="space-y-1">
              <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
                {item.action}
              </h2>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/patch-notes-fixes"
          className="inline-flex rounded-full border px-4 py-2 text-xs font-semibold transition hover:opacity-85"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Patch v0.1.249 / v0.1.248 Notes →
        </Link>
        <Link
          href="/tactics"
          className="inline-flex rounded-full border px-4 py-2 text-xs font-semibold transition hover:opacity-85"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Trenches, Supply &amp; Cover Tactics →
        </Link>
        <Link
          href="/mods"
          className="inline-flex rounded-full border px-4 py-2 text-xs font-semibold transition hover:opacity-85"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          DefiladeSE &amp; Community Mods →
        </Link>
      </div>
    </div>
  );
}
