import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";

export const metadata = pageMetadata("/game-modes-coop", {
  title: "Defilade Game Modes, Online Co-op / PvP & 8-Month Roadmap",
  description:
    "All 5 Defilade Early Access game modes (Skirmish RTS, Frontlines, Squads, Search and Destroy, Defend), Online PvP & Co-op multiplayer support, and the 8-month roadmap (Campaign & Map Editor).",
});

const MODES = [
  { name: "Skirmish RTS", desc: "Classic base building, FOB logistics, capture flags, and combined-arms warfare against AI or players." },
  { name: "Frontlines", desc: "Tug-of-war sector combat pushing connected trench networks and fortified outposts across the map (surrender CTD fixed in v0.1.240)." },
  { name: "Squads", desc: "Focused small-unit tactical micro leveraging autonomous cover, smoke screens, and house clearing." },
  { name: "Search & Destroy", desc: "High-stakes objective raids pairing recon drones, sniper teams, and fast strike elements." },
  { name: "Defend", desc: "Dig layered trenches, stock supply lorries, and repel escalating waves—watch out for v0.1.244 Bridge Tanks (announced as v0.1.242) that lay new river crossings from Wave 2 onward." },
];

export default function GameModesCoopPage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Modes · Multiplayer · Roadmap
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Game Modes, Online Co-op / PvP &amp; Roadmap
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Defilade supports Single-player, Online PvP (including 1v1 &amp; 2v2 Quick Match added in v0.1.247), and Online Co-op across 5 Early Access modes, with an ~8-month roadmap to 1.0.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {MODES.map((m) => (
          <div key={m.name} className="rounded-[22px] border p-5 space-y-1.5" style={cardStyle}>
            <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
              {m.name}
            </h2>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              {m.desc}
            </p>
          </div>
        ))}
      </div>

      <section className="rounded-[24px] border p-6 space-y-3" style={cardStyle}>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Multiplayer Troubleshooting &amp; Tactical Pause Tips
        </h2>
        <ul className="space-y-2 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>&ldquo;In Another Build&rdquo; Error:</strong>{" "}
            Check the v0.1.247 lobby version indicator to see which side is out of date—the player on the older build should restart the game from Steam to update (both players do not need to quit Steam if one is already current).
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Finding a Friend&apos;s Lobby (50-Server Cap):</strong>{" "}
            Steam returns 50 nearby lobbies by default; type the <strong>beginning</strong> of the host&apos;s Steam name into Lobby Search to filter directly. Note that lobbies created on older builds may not appear in search results.
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Player Caps &amp; Community Co-op Reports:</strong>{" "}
            Skirmish RTS supports up to <strong>3v3</strong> (per the Early Access launch announcement), while Quick Match (v0.1.247) queues <strong>1v1 and 2v2</strong>. Some community reports note occasional Early Access co-op quirks with shared reinforcements or shared airstrikes—coordinate call-ins with teammates.
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Single-Player Tactical Pause:</strong>{" "}
            Press <kbd className="rounded border px-1.5 py-0.5 text-[11px]" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>SPACE</kbd>{" "}
            any time in solo matches to freeze combat while issuing orders to every squad.
          </li>
        </ul>
      </section>

      <section className="rounded-[24px] border p-6 space-y-3" style={cardStyle}>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Early Access Roadmap (~8 Months Planned)
        </h2>
        <ul className="grid gap-2 text-xs sm:grid-cols-2" style={{ color: "var(--ap-muted)" }}>
          <li className="rounded-xl border px-3.5 py-2.5" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
            • <strong style={{ color: "var(--ap-text)" }}>Full Single-Player Campaign:</strong> Dedicated narrative/operational progression mode.
          </li>
          <li className="rounded-xl border px-3.5 py-2.5" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
            • <strong style={{ color: "var(--ap-text)" }}>In-Game Map Editor:</strong> Create and share custom tactical battlefields.
          </li>
          <li className="rounded-xl border px-3.5 py-2.5" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
            • <strong style={{ color: "var(--ap-text)" }}>Expanded Rosters:</strong> Additional factions, maps, vehicles &amp; infantry specialists.
          </li>
          <li className="rounded-xl border px-3.5 py-2.5" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
            • <strong style={{ color: "var(--ap-text)" }}>Ongoing Balance &amp; Polish:</strong> Continuous AI, supply, and multiplayer tuning.
          </li>
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/factions"
          className="inline-flex rounded-full px-5 py-2.5 text-xs font-semibold text-black transition hover:opacity-90"
          style={{ backgroundColor: "var(--ap-accent)" }}
        >
          Compare West, East &amp; Rebels →
        </Link>
        <Link
          href="/units-vehicles"
          className="inline-flex rounded-full border px-5 py-2.5 text-xs font-semibold transition hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Units, Tanks &amp; KA-52 Helicopters →
        </Link>
        <Link
          href="/patch-notes-fixes"
          className="inline-flex rounded-full border px-5 py-2.5 text-xs font-semibold transition hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Latest Patches (v0.1.247 Quick Match &amp; KA-52) →
        </Link>
      </div>

      <Link className="block text-sm underline underline-offset-4" href="/cheats-sandbox">Check sandbox options before setting up a practice match →</Link>
    </div>
  );
}
