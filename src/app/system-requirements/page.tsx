import { buildPageJsonLd } from "@/lib/page-jsonld";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { PcSpecChecker } from "@/components/PcSpecChecker";

export const metadata = pageMetadata("/system-requirements", {
  title: "Defilade System Requirements (PC) & Vulkan GPU Checker",
  description:
    "Official Defilade PC system requirements on Steam (App 5246700): Windows 10/11 64-bit, i5-6500 / Ryzen 3 1300X, 8–16 GB RAM, 4 GB Vulkan GPU (GTX 1650 / RX 570), plus interactive spec checker.",
});

const PAGE_LD = buildPageJsonLd({
  path: "/system-requirements",
  name: "Defilade System Requirements",
  description:
    "Official Defilade PC requirements on Steam (App 5246700), interactive Vulkan GPU checker, v0.1.256 single-player Saved Games note, Dec 19 demo retirement status, and Early Access crash fixes.",
  lastReviewed: "2026-12-20",
  citations: [
    "https://store.steampowered.com/app/5246700",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109778",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109687",
    "https://store.steampowered.com/news/app/5246700/view/686398872497424709",
  ],
});

export default function SystemRequirementsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_LD) }}
      />
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          PC Specs &amp; Vulkan
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Defilade System Requirements
        </h1>
        <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
          Verified against the{" "}
          <a
            href="https://store.steampowered.com/app/5246700"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            official Defilade Steam store page
          </a>{" "}
          (Dec 20, 2026).
        </p>
      </div>

      <PcSpecChecker />

      <section
        className="rounded-[22px] border p-6 overflow-x-auto"
        style={{
          backgroundColor: "var(--ap-surface)",
          borderColor: "var(--ap-border)",
        }}
      >
        <table className="w-full min-w-[480px] text-left text-xs">
          <thead>
            <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
              <th className="py-2.5 pr-4 font-semibold">Component</th>
              <th className="py-2.5 pr-4 font-semibold">Minimum (Official Steam)</th>
              <th className="py-2.5 font-semibold">Recommended</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            <tr>
              <td className="py-3 pr-4 font-semibold">OS</td>
              <td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>Windows 10 (64-bit)</td>
              <td className="py-3" style={{ color: "var(--ap-muted)" }}>Windows 11 (64-bit)</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold">CPU</td>
              <td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>Intel Core i5-6500 / AMD Ryzen 3 1300X (4 cores)</td>
              <td className="py-3" style={{ color: "var(--ap-muted)" }}>Modern 6+ core CPU</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold">RAM</td>
              <td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>8 GB RAM</td>
              <td className="py-3" style={{ color: "var(--ap-muted)" }}>16 GB RAM</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold">GPU</td>
              <td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>4 GB VRAM + Vulkan (GTX 1650 / RX 570)</td>
              <td className="py-3" style={{ color: "var(--ap-muted)" }}>6+ GB VRAM Vulkan GPU</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section
        className="rounded-[22px] border p-6 space-y-3"
        style={{
          backgroundColor: "var(--ap-surface)",
          borderColor: "var(--ap-border)",
        }}
      >
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Early Access Crash &amp; Late-Game FPS Fixes
        </h2>
        <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Vulkan Launch Crash / Black Screen:</strong>{" "}
            Add <code>-force-vulkan</code> in Steam Launch Options and update your GPU drivers for Vulkan 1.3.
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>AMD Match-Start Freeze:</strong>{" "}
            Update to Patch{" "}
            <a
              href="https://store.steampowered.com/news/app/5246700/view/686398872497424709"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              <code>v0.1.239+</code>
            </a>
            , which fixed loading stalls from thermal scopes and drone goggles.
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Late-Match CPU Frame Drops:</strong>{" "}
            Because every soldier runs independent AI, lowering squad shadow resolution and capping FPS at <strong>60</strong> stabilizes big artillery battles.
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Single-Player Saved Games (v0.1.256):</strong>{" "}
            Solo Skirmish, Sandbox, Frontlines, and Defend matches now support pause-menu <code>SAVE GAME</code> (resumed via <code>Single Player -&gt; Saved Games</code>) with overwrite support and a <code>RECOVER PREVIOUS SAVE</code> fallback if the newest save is damaged; saving is disabled while hosting or joining multiplayer matches (
            <a
              href="https://store.steampowered.com/news/app/5246700/view/268690734545109778"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              v0.1.256 notes
            </a>
            ).
          </li>
          <li>
            • <strong style={{ color: "var(--ap-text)" }}>Free Demo Officially Decommissioned (Dec 19, 2026):</strong>{" "}
            The public Steam demo was{" "}
            <a
              href="https://store.steampowered.com/news/app/5246700/view/268690734545109687"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              officially retired on Dec 19, 2026
            </a>{" "}
            because it became outdated compared to Early Access—benchmark your PC directly on the current Steam Early Access build instead.
          </li>
        </ul>
        <div className="flex flex-wrap gap-4 pt-1">
          <Link
            href="/patch-notes-fixes"
            className="inline-flex text-xs font-semibold text-[#30d158] hover:underline"
          >
            View All Early Access Patches (v0.1.256 Saved Games / v0.1.250) →
          </Link>
          <Link
            href="/game-modes-coop"
            className="inline-flex text-xs font-semibold hover:underline"
            style={{ color: "var(--ap-text)" }}
          >
            Multiplayer &amp; Waiting for Players Fixes →
          </Link>
        </div>
      </section>
    </div>
  );
}
