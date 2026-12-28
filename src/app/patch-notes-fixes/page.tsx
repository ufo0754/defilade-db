import { GuideFaq } from "@/components/GuideFaq";
import { buildPageJsonLd } from "@/lib/page-jsonld";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ExternalLink, Wrench, ShieldAlert, HelpCircle } from "lucide-react";

export const metadata = pageMetadata("/patch-notes-fixes", {
  title:
    "Defilade Patch Notes (v0.1.277, GAMBIT AI v0.1.275, v0.1.261 Direct Fire), Demo Status & Crash Fixes",
  description:
    "Defilade Early Access patches (Dec 15–26, 2026): v0.1.277 save freeze & Frontlines CARRY ON fixes, v0.1.275 GAMBIT AI commander, v0.1.261 Tank Direct Fire (F), Rebels Tunnel Barracks, v0.1.256 Saved Games, and Dec 19 demo retirement.",
});

const PATCH_FAQS = [
  {
    q: "What changed in Defilade Patch v0.1.277 and v0.1.275 (Dec 25–26, 2026)?",
    a: "Patch v0.1.275 introduced the GAMBIT AI commander as the default first bot in Skirmish (1v1–3v3 and 3-way matches, single-player and lobby); it gathers an army before attacking, flanks from the side, and raids bases, while previous bots stay selectable via seat arrows. Patch v0.1.277 added +/- zoom keys, tunnel barracks rally selection inside tunnel view, teammate building owner tooltips, 1,500-char bug reports with auto-diagnostics, and major save fixes (stopped long-match save freezes, soldiers re-enter vehicles after load, Frontlines CARRY ON preserves walls/helipads/medic tents/bunkers/outposts, and Ctrl+number groups persist), plus soldier wall-exit pathing fixes.",
  },
  {
    q: "What changed in Defilade Patch v0.1.261 (Dec 21, 2026)?",
    a: "Patch v0.1.261 added Tank Direct Fire (select a tank and press F to aim the turret with the mouse, left-click to fire, right-click to drive, Esc or F to exit), Tank Draw-to-Reverse (right-click & hold and drag behind the tank to reverse almost as fast as forward), and Rebels Tunnel Barracks (drag from a tunnel toward the wall to dig an underground barracks that trains 4× slower and is destroyed with no refund if an enemy holds the doorway uncontested). It also fixed AMD Radeon RX 5000 (5500/5600/5700) freeze-crashes, added a full-size Hotkeys button at the top of Options, fixed tall-building floor locking, and resolved co-op ownership bugs.",
  },
  {
    q: "Can you save matches in Defilade?",
    a: "Yes. Patch v0.1.256 (Dec 20, 2026) added Saved Games for single-player Skirmish, Sandbox, Frontlines, and Defend matches. Open the pause menu and click SAVE GAME to save (overwriting existing saves is supported, with a RECOVER PREVIOUS SAVE fallback if the newest save is damaged), then resume via Single Player -> Saved Games on the main menu. Saving is disabled while hosting or joining multiplayer matches.",
  },
  {
    q: "Is the free Defilade Steam demo still available?",
    a: "No. RBGames officially decommissioned the free Steam demo on December 19, 2026 because it had become outdated compared to the Steam Early Access build.",
  },
  {
    q: "What changed in Defilade Patch v0.1.250 (Dec 19, 2026)?",
    a: "Patch v0.1.250 buffed tanks (+20% HP, +10% range: 115 m vs infantry / 264 m vs vehicles), BMP/Bradley (+20% range; tank shell 1-shots BMP-3, Bradley takes 2), mortars (doubled to 250 m outside Frontlines; direct hits kill infantry outright), and air defence (+15%). It lowered Skirmish ATGM Team cost from 1000 to 700, fixed right-click vehicle attack orders and tanks firing into buildings, added 60%/30% damage bars on unit cards, restored Scud launch animations/audio, and fixed AMD explosion/smoke flicker.",
  },
  {
    q: "Why is Defilade stuck on Waiting for Players?",
    a: "Patch v0.1.248 added the Waiting for Players status card so everyone can see whether each teammate or opponent is in, loading the map, joining, or dropped. Quick Match now waits up to 10 minutes (increased from 2 minutes) for players who are still loading, and cancels early only if someone never connects, drops out without returning, or exceeds 10 minutes. v0.1.248 also fixed a Windows host bug where other players could not enter while the host was loading.",
  },
  {
    q: "What changed in Defilade Patch v0.1.249 and v0.1.248 (Dec 18, 2026)?",
    a: "Patch v0.1.249 added an in-game WIKI on the main menu (covering modes, supply, ranks, and every unit card with costs), a Stop Order hotkey (H by default) to hold units in place, a direct FLY IT YOURSELF button on drone operator cards, default Fill Screen mode, and Frontlines pause fixes. Patch v0.1.248 added the Waiting for Players card, extended Quick Match loading wait time from 2 to 10 minutes, and fixed Windows-hosted Quick Match loading disconnects.",
  },
  {
    q: "What changed in Defilade Patch v0.1.247 and v0.1.246 (Dec 17, 2026)?",
    a: "Patch v0.1.247 added 1v1 and 2v2 Quick Match (with lobby version checks, filters, and disconnect rejoin), dedicated unarmed Ambulance Medics that enter buildings to evacuate wounded soldiers, and real vehicle Pop Smoke grenade launchers that block ATGM/RPG lock-on. Patch v0.1.246 added the KA-52 attack helicopter to the East helipad and gave East and Rebels a dedicated One-Way Drone card.",
  },
  {
    q: "How do I fix Defilade startup crashes, black screens, or AMD loading freezes?",
    a: "First make sure Steam has updated you to v0.1.239 or newer (which fixed the AMD thermal scope and drone goggles loading freeze). If the game still crashes on boot, add -force-vulkan to Steam Launch Options and update your GPU driver to support Vulkan 1.3.",
  },
  {
    q: "What changed in Defilade Patch v0.1.244 (announced as v0.1.242 DEFEND Bridgeheads)?",
    a: "Although originally announced under v0.1.242, RBGames confirmed v0.1.242 was never pushed to Steam and the DEFEND Bridgeheads update shipped in v0.1.244. Enemy waves in Defend mode now deploy Bridge Tanks to lay their own river crossings—and from wave 2 onward can lay extra bridges even while existing bridges stand.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PATCH_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const PAGE_LD = buildPageJsonLd({
  path: "/patch-notes-fixes",
  name: "Defilade Patch Notes & Launch Crash Fixes",
  description:
    "Verified Defilade Steam Early Access patch notes from v0.1.239 through v0.1.277, including v0.1.277 save and pathing fixes, v0.1.275 GAMBIT AI commander, Tank Direct Fire (F), Rebels Tunnel Barracks, AMD RX 5000 freeze fix, Saved Games, and balance updates.",
  lastReviewed: "2026-12-27",
  citations: [
    "https://store.steampowered.com/news/app/5246700/view/268690734545111850",
    "https://store.steampowered.com/news/app/5246700/view/268690734545111730",
    "https://store.steampowered.com/news/app/5246700/view/268690734545110348",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109778",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109687",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109560",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109372",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109335",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109168",
    "https://store.steampowered.com/news/app/5246700/view/670636908128240204",
    "https://store.steampowered.com/news/app/5246700/view/670636908128240146",
    "https://store.steampowered.com/news/app/5246700/view/686398872497424723",
    "https://store.steampowered.com/news/app/5246700/view/686398872497424709",
  ],
});

const PATCHES = [
  {
    version: "v0.1.277",
    date: "Dec 26, 2026",
    title: "Patch Fixes: Saves, Tunnel Barracks & Soldier Pathing",
    bullets: [
      "Controls & HUD QoL: Added + / - zoom keys, click a Rebels tunnel barracks inside tunnel view to pick where trained squads emerge, hover teammate bases or buildings to see the owner, and expanded bug reports to 1,500 chars with auto-attached selection, connection, and mod status.",
      "Save & Frontlines CARRY ON Fixes: Fixed long-match save freezes (auto-cancels if stuck), soldiers now re-enter vehicles and helicopters after loading, Frontlines CARRY ON preserves concrete walls, helipads, medic tents, bunkers, and outposts, and fixed outline soldiers, dug trench earth, and saved Ctrl+number groups.",
      "Soldier Wall-Exit Pathing: Soldiers now exit walled yards instead of looping at gates, climb out if trapped, and stop walling themselves in while building concrete rings.",
    ],
  },
  {
    version: "v0.1.275",
    date: "Dec 25, 2026",
    title: "GAMBIT AI Update",
    bullets: [
      "New GAMBIT AI Commander: Available to everyone as the default first bot in Skirmish (1v1–3v3 and 3-way matches, both single-player and lobby). GAMBIT gathers an army before attacking, flanks from the side, and raids bases.",
      "Previous Bots Preserved: Earlier AI commanders remain selectable via the lobby seat arrows.",
    ],
  },
  {
    version: "v0.1.261",
    date: "Dec 21, 2026",
    title: "Patch Fixes + Direct Fire and Tunnel Barracks",
    bullets: [
      "Tank Direct Fire (F): Select a tank and press F (or click the Direct Fire button) so the turret tracks your mouse. Left-click fires one round while the cursor reports loading / no line / out of range; right-click still drives while aiming; Esc or F returns control to the crew.",
      "Tank Draw-to-Reverse: Right-click & hold on a tank, drag a path behind it, and release to reverse almost as fast as forward. The tank stops short of map edges, water, wrecks, or buildings and displays reason text.",
      "Rebels Tunnel Barracks: Press on a tunnel and drag toward the wall to dig an underground barracks. It trains squads 4× slower than surface barracks and spawns them underground—and is destroyed with no refund if an enemy occupies the doorway uncontested.",
      "AMD RX 5000 Freeze Fix & Options UI: Fixed an engine freeze-crash affecting AMD Radeon RX 5000 series (5500/5600/5700) GPUs, and added a big full-size Hotkeys button at the top of Options.",
      "Building & Co-op Ownership Fixes: Fixed tall-building floor lock issues, and resolved co-op ownership bugs (medevac and rearmed soldiers now obey their own player, bots stop stealing ammo trucks, and rejoining restores your army).",
    ],
  },
  {
    version: "v0.1.256",
    date: "Dec 20, 2026",
    title: "Patch Fixes + Saved Games",
    bullets: [
      "Single-Player Saved Games: Mid-match saving is now live for single-player Skirmish, Sandbox, Frontlines, and Defend matches—open the pause menu and choose SAVE GAME, then resume from Single Player -> Saved Games on the main menu.",
      "Overwrite & Recovery Fallback: Overwriting existing saves is supported, and a RECOVER PREVIOUS SAVE fallback lets you restore the prior save if your newest save file is damaged.",
      "Multiplayer Restriction: Saving is disabled while hosting or joining multiplayer matches.",
    ],
  },
  {
    version: "Demo Retired",
    date: "Dec 19, 2026",
    title: "The Demo Has Been Officially Decommissioned",
    bullets: [
      "Official Retirement: RBGames officially retired and decommissioned the free Steam demo because it had become outdated compared to the current Early Access build.",
    ],
  },
  {
    version: "v0.1.250",
    date: "Dec 19, 2026",
    title: "Patch Fixes + Balance + Map Edge",
    bullets: [
      "Armor & IFV Balance: Tanks are 20% stronger (3 frontal tank shells or 4 rockets to destroy) with +10% range (115 m vs infantry, 264 m vs vehicles) and stronger coaxial MGs. BMP & Bradley gain +20% range (115 m cannon, 216 m / 194 m Skirmish missile); 1 tank shell destroys a BMP-3 while Bradleys take 2.",
      "Mortars, AA & Economy: Mortars double range to 250 m (except Frontlines); direct mortar/rocket/shell/artillery/bomb hits kill soldiers outright. Air defence (Gepard, ZU-23, Kub, Verba) is +15% more effective. ATGM Team drops to 700 in Skirmish (was 1000); Ammo Trucks gain +20% HP and cost +150 (308 Skirmish / 750 Frontlines).",
      "Vehicle Attack & UI Fixes: Right-clicking an enemy with vehicles now issues a proper attack order (fires from max range instead of driving into the enemy); tanks fire into buildings and rooftops; unit cards show live standing headcount with 60% orange / 30% red damage bars.",
      "Visual & AMD Fixes: Rolling fog terrain and rivers extend past map edges; Scud missile launch visuals and roar restored; explosions/smoke/fire frame-picking fixed to resolve AMD GPU flicker; in-game Wiki updated with new stats.",
    ],
  },
  {
    version: "v0.1.249",
    date: "Dec 18, 2026",
    title: "Patch Fixes + Wiki + Stop Order",
    bullets: [
      "In-Game WIKI (Main Menu): Explains every game mode, supply, orders, combat, wounded, prisoners, ranks, and every building, defence, and unit with faction cards, costs, and annotated diagrams (English).",
      "Stop Order (H Key): Select men, squads, or vehicles and press H to stop and hold position immediately (customizable on the HOTKEYS page; reverse key is now labeled REVERSE).",
      "Drone Operator Shortcut: Drone operators now include a FLY IT YOURSELF button directly on their unit card so you can pilot a drone without opening the drone panel.",
      "Pause & Display Fixes: FILL SCREEN is enabled by default (no black bars), trenches/wire/walls placed while paused appear immediately, Frontlines allows recruiting/calling reserves while paused, joining an active match notifies you that you will spectate, and the East build menu now shows East-specific buildings.",
    ],
  },
  {
    version: "v0.1.248",
    date: "Dec 18, 2026",
    title: "Patch Fixes + Waiting For Players",
    bullets: [
      "Waiting For Players Card: In-match card shows each player's live status (in, loading the map, joining, or dropped) and elapsed wait timer while others finish loading.",
      "10-Minute Loading Grace Window: Quick Match no longer cancels after 2 minutes while a player is still loading—it waits up to 10 minutes, cancelling early only if a player never connects, drops out without returning, or exceeds 10 minutes.",
      "Windows Host Fix: Quick matches hosted on Windows now run the battle inside the game itself, fixing the bug where nobody could join while the host was still loading.",
      "Match-Found Setup Card: Stays visible with setup status and a timer until your game starts loading, with a leave button if you need to back out.",
    ],
  },
  {
    version: "v0.1.247",
    date: "Dec 17, 2026",
    title: "Patch Fixes + Quick Match + Ambulance Medics + Pop Smoke",
    bullets: [
      "Quick Match (1v1 / 2v2): Search Skirmish RTS, Frontlines, or Any mode on your exact version while browsing menus, with a 15-second accept card, rejoin after disconnect, version tags, and saved lobby filters.",
      "Ambulance Medics: Ambulances now carry unarmed green-cross medics who enter houses and climb roofs to carry wounded soldiers back while popping defensive smoke (synced in Co-op and used by AI).",
      "Vehicle Pop Smoke: Vehicles fire real twin smoke grenades from launchers via POP SMOKE (or automatically when reversing, under missile fire, or dismounting infantry) to screen against ATGM and rocket teams.",
      "Lobby Fixes: Accurate free-seat counts per map, clear join-rejection reasons, and version-mismatch warnings showing which player needs to restart Steam.",
    ],
  },
  {
    version: "v0.1.246",
    date: "Dec 17, 2026",
    title: "Patch Fixes + KA-52 Attack Helicopter",
    bullets: [
      "New East Unit: The KA-52 attack helicopter joins the East faction and can be deployed from the Helipad.",
      "One-Way Drone Card: Both East and Rebels now get a dedicated One-Way Drone deployment card.",
    ],
  },
  {
    version: "v0.1.244 (incl. v0.1.242 notes)",
    date: "Dec 16, 2026",
    title: "Patch Fixes + DEFEND Bridgeheads (Bridge Tanks — Shipped in v0.1.244)",
    bullets: [
      "Version Correction: RBGames noted that v0.1.242 was announced but never pushed to Steam—all DEFEND Bridgeheads changes officially shipped in v0.1.244.",
      "DEFEND mode waves now bring Bridge Tanks—if no crossing over the river exists, the wave lays its own bridge and pushes across.",
      "From Wave 2 onward, waves can deploy a Bridge Tank to create new river crossings even when existing bridges are still intact.",
      "Tactical tip: Stop relying solely on blowing bridges; place AT/RPG teams and MG crossfire along likely riverbank bridgeheads.",
    ],
  },
  {
    version: "v0.1.240",
    date: "Dec 16, 2026",
    title: "Patch Fixes + Lobby Search",
    bullets: [
      "Fixed a crash-to-desktop (CTD) in Frontlines mode that triggered ~30 seconds after an army broke and surrendered (caused by orphaned soldiers left without a squad).",
      "Added and improved multiplayer Lobby Search functionality for Online PvP and Co-op sessions.",
    ],
  },
  {
    version: "v0.1.239",
    date: "Dec 16, 2026",
    title: "Match-Start Freeze Fix (AMD GPUs)",
    bullets: [
      "Fixed long loading-screen freezes at match start where Windows reported 'Not Responding'—most common on AMD graphics cards.",
      "Resolved shader stalls linked to the thermal scope and drone goggles during initial match loading.",
    ],
  },
];

export default function PatchNotesPage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_LD) }}
      />

      <div className="space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Steam App ID 5246700 · $19.00 Early Access · 16,195 Peak Players
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Defilade Patch Notes &amp; Launch Crash Fixes
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Day-1 Early Access hotfixes from RBGames, Vulkan/FPS troubleshooting,
          and verified answers to the biggest launch questions.
        </p>
      </div>

      <aside className="rounded-xl border border-zinc-500/30 p-4 text-sm space-y-2">
        <p>
          <strong>Quick Answer:</strong> The latest Steam Early Access build is{" "}
          <strong>v0.1.277</strong> (save-freeze fixes, vehicles re-entering after load, Frontlines <code>CARRY ON</code> wall/bunker preservation, tunnel barracks rally selection, <code>+/-</code> zoom, and soldier wall-exit pathing), following{" "}
          <strong>v0.1.275</strong> (<strong>GAMBIT AI</strong> commander), <strong>v0.1.261</strong> (Tank Direct Fire via <code>F</code> &amp; Rebels Tunnel Barracks), and <strong>v0.1.256</strong> (single-player Saved Games). Official Steam announcements last verified <strong>Dec 28, 2026</strong>.
        </p>
        <div className="flex flex-wrap gap-4">
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545111850" target="_blank" rel="noopener noreferrer">v0.1.277 (Saves &amp; Pathing Fixes)</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545111730" target="_blank" rel="noopener noreferrer">v0.1.275 (GAMBIT AI)</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545110348" target="_blank" rel="noopener noreferrer">v0.1.261 (Direct Fire &amp; Tunnel Barracks)</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109778" target="_blank" rel="noopener noreferrer">v0.1.256 (Saved Games)</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109687" target="_blank" rel="noopener noreferrer">Demo Decommissioned</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109560" target="_blank" rel="noopener noreferrer">v0.1.250</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109372" target="_blank" rel="noopener noreferrer">v0.1.249</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109335" target="_blank" rel="noopener noreferrer">v0.1.248</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109168" target="_blank" rel="noopener noreferrer">v0.1.247</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/670636908128240204" target="_blank" rel="noopener noreferrer">v0.1.246</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/670636908128240146" target="_blank" rel="noopener noreferrer">v0.1.244 (Bridgeheads)</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/670636908128239617" target="_blank" rel="noopener noreferrer">v0.1.242 (announcement)</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/686398872497424723" target="_blank" rel="noopener noreferrer">v0.1.240</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/686398872497424709" target="_blank" rel="noopener noreferrer">v0.1.239</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/686398872497424707" target="_blank" rel="noopener noreferrer">Early Access launch</a>
        </div>
      </aside>

      {/* Latest Hotfixes */}
      <section className="space-y-3">
        {PATCHES.map((p) => (
          <article key={p.version} className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#30d158]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#30d158]">
                  {p.version}
                </span>
                <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
                  {p.title}
                </h2>
              </div>
              <span className="text-xs" style={{ color: "var(--ap-muted)" }}>
                {p.date}
              </span>
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              {p.bullets.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* Launch Workarounds */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-[#38bdf8]" />
            <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
              Startup / Vulkan Crash &amp; FPS Fixes
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>
              • <strong style={{ color: "var(--ap-text)" }}>Boot / Black Screen:</strong>{" "}
              Add <code>-force-vulkan</code> to Steam Launch Options and update GPU drivers to support Vulkan 1.3.
            </li>
            <li>
              • <strong style={{ color: "var(--ap-text)" }}>Late-Match CPU Lag:</strong>{" "}
              Lower squad shadow resolution and cap FPS to <strong>60</strong> during heavy artillery &amp; large infantry battles.
            </li>
          </ul>
        </div>

        <div className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-[#f59e0b]" />
            <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
              Known Launch Limitations (EA)
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>
              • <strong style={{ color: "var(--ap-text)" }}>Multiplayer Saving Disabled:</strong>{" "}
              Patch v0.1.256 added Saved Games for single-player matches (Skirmish, Sandbox, Frontlines, Defend), while saving remains disabled when hosting or joining multiplayer matches.
            </li>
            <li>
              • <strong style={{ color: "var(--ap-text)" }}>Steam Achievements:</strong>{" "}
              Not enabled at EA launch—planned alongside upcoming Early Access milestones.
            </li>
          </ul>
        </div>
      </section>

      {/* Official Links */}
      <section className="rounded-[24px] border p-6 space-y-3" style={cardStyle}>
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-[#30d158]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Official Steam Updates &amp; Patch History
          </h2>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Defilade launched into Steam Early Access on December 15, 2026 at $19.00 USD (Very Positive reception). All official patches download automatically via Steam—never download unofficial patch archives.
        </p>
        <div className="flex flex-wrap gap-2.5 pt-1">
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
          <Link
            href="/units-vehicles"
            className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition hover:opacity-85"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          >
            Units, Armor &amp; KA-52 Guide →
          </Link>
          <Link
            href="/system-requirements"
            className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition hover:opacity-85"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          >
            PC Specs &amp; Vulkan Checker →
          </Link>
        </div>
      </section>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
