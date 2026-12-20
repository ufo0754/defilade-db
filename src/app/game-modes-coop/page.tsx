import { GuideFaq } from "@/components/GuideFaq";
import { buildPageJsonLd } from "@/lib/page-jsonld";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";

export const metadata = pageMetadata("/game-modes-coop", {
  title: "Defilade Game Modes, Online Co-op / PvP & 8-Month Roadmap",
  description:
    "All 5 Defilade Early Access game modes (Skirmish RTS, Frontlines, Squads, Search and Destroy, Defend), v0.1.256 single-player Saved Games (disabled in multiplayer), Quick Match Waiting for Players (v0.1.248), and the 8-month roadmap.",
});

const COOP_FAQS = [
  {
    q: "Can you save matches in Defilade?",
    a: "Yes, in single-player. Patch v0.1.256 (Dec 20, 2026) added Saved Games for single-player Skirmish, Sandbox, Frontlines, and Defend matches (pause menu -> SAVE GAME, resume via Single Player -> Saved Games, with overwrite support and a RECOVER PREVIOUS SAVE fallback). Saving is disabled while hosting or joining multiplayer matches.",
  },
  {
    q: "Why is Defilade stuck on Waiting for Players?",
    a: "In Patch v0.1.248, Defilade added a Waiting for Players card that shows whether each player is in, loading the map, joining, or dropped. Quick Match waits up to 10 minutes for players who are still loading, and ends early if a player never connects or drops out without returning. If you saw disconnects before v0.1.248 on a Windows host, update via Steam—v0.1.248 fixed that Windows host loading bug.",
  },
  {
    q: "Can I join a Defilade multiplayer match that is already in progress?",
    a: "Per Patch v0.1.249, joining a match already underway places you in spectator mode, and both the game list and on-screen HUD now notify you that you will be watching.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: COOP_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const PAGE_LD = buildPageJsonLd({
  path: "/game-modes-coop",
  name: "Game Modes, Online Co-op / PvP & Roadmap",
  description:
    "Defilade 5 Early Access game modes, v0.1.256 single-player Saved Games (disabled in multiplayer), 1v1/2v2 Quick Match, Waiting for Players troubleshooting (v0.1.248), spectator status (v0.1.249), and 8-month roadmap.",
  lastReviewed: "2026-12-20",
  citations: [
    "https://store.steampowered.com/news/app/5246700/view/268690734545109778",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109687",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109372",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109335",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109168",
  ],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_LD) }}
      />
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Modes · Multiplayer · Roadmap · Verified Dec 20, 2026
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Game Modes, Online Co-op / PvP &amp; Roadmap
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          <strong>Quick Answer:</strong> Defilade supports Single-player (with{" "}
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109778" target="_blank" rel="noopener noreferrer">v0.1.256 Saved Games</a>{" "}
          in Skirmish, Sandbox, Frontlines, and Defend; saving is disabled in multiplayer), Online PvP (including 1v1 &amp; 2v2 Quick Match from{" "}
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109168" target="_blank" rel="noopener noreferrer">v0.1.247</a>{" "}
          with the v0.1.248 Waiting for Players card), and Online Co-op across 5 Early Access modes, with an ~8-month roadmap to 1.0. Note: the older free Steam demo was{" "}
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109687" target="_blank" rel="noopener noreferrer">officially decommissioned on Dec 19, 2026</a>.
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
            • <strong style={{ color: "var(--ap-text)" }}>Waiting for Players &amp; 10-Min Quick Match Window (v0.1.248):</strong>{" "}
            The in-match Waiting for Players card distinguishes whether each player is <em>in</em>, <em>loading the map</em>, <em>joining</em>, or <em>dropped</em>. Quick Match now waits up to <strong>10 minutes</strong> for loading players (cancelling early if someone never connects or drops out without returning), and Windows-hosted Quick Matches now run inside the game so others can join while the host loads (
            <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109335" target="_blank" rel="noopener noreferrer">official v0.1.248 notes</a>
            ).
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>&ldquo;In Another Build&rdquo; Error:</strong>{" "}
            Check the v0.1.247 lobby version indicator to see which side is out of date—the player on the older build should restart the game from Steam to update (both players do not need to quit Steam if one is already current).
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Finding a Friend&apos;s Lobby (50-Server Cap) &amp; Spectating:</strong>{" "}
            Steam returns 50 nearby lobbies by default; type the <strong>beginning</strong> of the host&apos;s Steam name into Lobby Search to filter directly. Per{" "}
            <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109372" target="_blank" rel="noopener noreferrer">v0.1.249</a>
            , joining a match already in progress notifies you that you will be watching as a spectator.
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Player Caps &amp; Community Co-op Reports:</strong>{" "}
            Skirmish RTS supports up to <strong>3v3</strong> (per the Early Access launch announcement), while Quick Match (v0.1.247) queues <strong>1v1 and 2v2</strong>. Some community reports note occasional Early Access co-op quirks with shared reinforcements or shared airstrikes—coordinate call-ins with teammates.
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Single-Player Saved Games (v0.1.256):</strong>{" "}
            Save solo Skirmish, Sandbox, Frontlines, and Defend matches from the pause menu (<code>SAVE GAME</code>) and resume via <code>Single Player -&gt; Saved Games</code> on the main menu. Overwriting saves is supported alongside a <code>RECOVER PREVIOUS SAVE</code> fallback if the newest save is damaged. Saving is disabled while hosting or joining multiplayer matches (
            <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109778" target="_blank" rel="noopener noreferrer">official v0.1.256 notes</a>
            ).
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Single-Player Tactical Pause:</strong>{" "}
            Press <kbd className="rounded border px-1.5 py-0.5 text-[11px]" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>SPACE</kbd>{" "}
            any time in solo matches to freeze combat while issuing orders—and as of v0.1.249, trenches/wire/walls appear immediately while paused and you can recruit or call reserves while paused in Frontlines.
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
          Latest Patches (v0.1.256 Saved Games &amp; v0.1.250 Balance) →
        </Link>
      </div>

      <Link className="block text-sm underline underline-offset-4" href="/cheats-sandbox">Check sandbox options before setting up a practice match →</Link>

      <GuideFaq questions={FAQ_LD.mainEntity} />
    </div>
  );
}
