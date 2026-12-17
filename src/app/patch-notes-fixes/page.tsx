import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ExternalLink, Wrench, ShieldAlert, HelpCircle } from "lucide-react";

export const metadata = pageMetadata("/patch-notes-fixes", {
  title:
    "Defilade Patch Notes (v0.1.247 / v0.1.246 / v0.1.242), Crash Fixes & Mid-Game Save Status",
  description:
    "Defilade Early Access patches (Dec 15–17, 2026): v0.1.247 Quick Match, Ambulance Medics & Pop Smoke, v0.1.246 East KA-52 Helicopter & One-Way Drone, v0.1.244 DEFEND Bridgeheads (announced as v0.1.242), v0.1.240/239 crash fixes, and mid-game save FAQ.",
});

const PATCH_FAQS = [
  {
    q: "What changed in Defilade Patch v0.1.247 and v0.1.246 (Dec 17, 2026)?",
    a: "Patch v0.1.247 added 1v1 and 2v2 Quick Match (with lobby version checks, filters, and disconnect rejoin), dedicated unarmed Ambulance Medics that enter buildings to evacuate wounded soldiers, and real vehicle Pop Smoke grenade launchers that block ATGM/RPG lock-on. Patch v0.1.246 added the KA-52 attack helicopter to the East helipad and gave East and Rebels a dedicated One-Way Drone card.",
  },
  {
    q: "Can you save mid-game in Defilade Early Access?",
    a: "Not yet. The December 15, 2026 Early Access launch build does not include a mid-game save button, which is currently one of the most requested QoL features from Steam players. Finish matches in one session or check official Steam Patch News for upcoming save support.",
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

const PATCHES = [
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

      <aside className="rounded-xl border border-zinc-500/30 p-4 text-sm">
        <p>Defilade is in Early Access. Official Steam announcements checked Dec 17, 2026.</p>
        <div className="mt-2 flex flex-wrap gap-4">
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109168">v0.1.247</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/670636908128240204">v0.1.246</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/670636908128240146">v0.1.244 (Bridgeheads)</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/670636908128239617">v0.1.242 (announcement)</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/686398872497424723">v0.1.240</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/686398872497424709">v0.1.239</a>
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/686398872497424707">Early Access launch</a>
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
              • <strong style={{ color: "var(--ap-text)" }}>No Mid-Game Save Yet:</strong>{" "}
              The launch Early Access build does not have a mid-match save button yet.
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
