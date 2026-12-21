import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import { TOTAL_DEFILADE_MODS } from "@/lib/defilade-data";
import Link from "next/link";
import { Terminal, Sparkles, Keyboard, ExternalLink, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/cheats-sandbox", {
  title: "Defilade Cheats, F10 Sandbox Menu & Vanilla Sandbox Mode Guide (2026)",
  description:
    "How to enable cheats and Sandbox mode in Defilade: F10 Tactical Cheat & Sandbox Menu (infinite supply, manpower, God Mode, unit spawner via DefiladeSE) plus the no-mod vanilla soft sandbox trick.",
});

const CHEAT_FAQS = [
  {
    q: "Does Defilade have built-in console commands or cheats?",
    a: "Vanilla Defilade does not include a text cheat console, so players use the community DefiladeSE loader with the Nexus Defilade Cheat and Sandbox Menu (F9 for settings / F10 for the tactical Mod Dock) for infinite supply, manpower, God Mode, unit spawning, fog-of-war toggles, and simulation speed.",
  },
  {
    q: "Can I play Sandbox mode in Defilade without installing mods?",
    a: "Yes. In Early Access skirmish and tutorial maps (the older free Steam demo was officially decommissioned on Dec 19, 2026), you can create a 'soft sandbox' without mods by avoiding the primary capture objective in tutorial or low-difficulty skirmish matches, which prevents enemy AI escalation so you can freely test FOBs, trenches, and formations.",
  },
  {
    q: "Which keys are reserved for Defilade mod and cheat menus?",
    a: "F6 is used by MapManager for custom map presets, F9 opens the DefiladeSE Mod Configuration Menu, and F10 opens the Tactical Cheat & Sandbox Menu. Avoid rebinding F7–F10 or ESC.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CHEAT_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function CheatsSandboxPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          F10 Mod Menu · Infinite Supply · Vanilla Sandbox
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Defilade Cheats &amp; Sandbox Mode Guide
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Test unit matchups, spawn armor columns, or build massive trench
          networks freely using the F10 Sandbox Menu or the vanilla no-mod trick.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Method 1: F10 Menu */}
        <section
          className="rounded-[22px] border p-6 space-y-3"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
          }}
        >
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-[#30d158]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              1. Tactical Cheat &amp; Sandbox Menu (F10)
            </h2>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Requires the community <strong style={{ color: "var(--ap-text)" }}>DefiladeSE</strong>{" "}
            loader and Nexus <strong style={{ color: "var(--ap-text)" }}>Defilade Cheat and Sandbox Menu</strong>. Press <kbd className="rounded border px-1.5 py-0.5 text-[11px]" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>F9</kbd> for settings or <kbd className="rounded border px-1.5 py-0.5 text-[11px]" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>F10</kbd>{" "}
            for the tactical Mod Dock in single-player or skirmish to toggle:
          </p>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Economy:</strong> Infinite Supply &amp; Manpower (MenCap).</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Live Spawner:</strong> Drop West, East, or Rebel squads &amp; armor on cursor.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>God Mode:</strong> Invincible soldiers, vehicles, and FOB structures.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Battlefield Controls:</strong> Toggle Fog of War &amp; simulation speed.</li>
          </ul>
          <a
            href="https://www.nexusmods.com/games/defilade/mods"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#30d158] hover:underline"
          >
            Official Defilade Nexus Mods Hub <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </section>

        {/* Method 2: Vanilla Soft Sandbox */}
        <section
          className="rounded-[22px] border p-6 space-y-3"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
          }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#f59e0b]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              2. Vanilla &ldquo;Soft Sandbox&rdquo; (No Mods)
            </h2>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Want to practice base building, trench digging, and supply loops
            without installing any script extenders?
          </p>
          <ol className="space-y-1.5 text-xs leading-relaxed list-decimal pl-4" style={{ color: "var(--ap-muted)" }}>
            <li>Launch a Skirmish or Tutorial match and lower AI difficulty to <strong style={{ color: "var(--ap-text)" }}>50%</strong>.</li>
            <li>Delay capturing the primary trigger objective to keep enemy escalation paused.</li>
            <li>Build multiple FOBs to stockpile Supply, then test artillery, smoke, and urban MG arcs safely.</li>
          </ol>
        </section>
      </div>

      {/* Reserved Hotkeys */}
      <section
        className="rounded-[22px] border p-6 space-y-3"
        style={{
          backgroundColor: "var(--ap-surface)",
          borderColor: "var(--ap-border)",
        }}
      >
        <div className="flex items-center gap-2">
          <Keyboard className="h-5 w-5 text-[#a855f7]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Reserved Mod &amp; Sandbox Hotkeys
          </h2>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3 text-xs" style={{ color: "var(--ap-muted)" }}>
          <div className="rounded-xl border p-3" style={{ borderColor: "var(--ap-border)" }}>
            <strong style={{ color: "var(--ap-text)" }}>F6 — MapManager</strong>
            <p className="mt-1">Load custom map presets &amp; generation debug options.</p>
          </div>
          <div className="rounded-xl border p-3" style={{ borderColor: "var(--ap-border)" }}>
            <strong style={{ color: "var(--ap-text)" }}>F9 — DefiladeSE Menu</strong>
            <p className="mt-1">Core Mod Configuration Menu for overhauls &amp; QoL packs.</p>
          </div>
          <div className="rounded-xl border p-3" style={{ borderColor: "var(--ap-border)" }}>
            <strong style={{ color: "var(--ap-text)" }}>F10 — Tactical Mod Dock</strong>
            <p className="mt-1">Defilade Cheat and Sandbox Menu: resources, God Mode, spawner &amp; Fog of War.</p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/mods"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#30d158] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90"
        >
          All {TOTAL_DEFILADE_MODS} Community Mods <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/base-building-trenches"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          FOB, Trenches &amp; Beat Skirmish AI
        </Link>
        <Link
          href="/controls-keybinds"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Full Controls &amp; Keybinds
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
