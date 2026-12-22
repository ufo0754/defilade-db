import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ShieldAlert, Wifi } from "lucide-react";
import { DefiladeModDirectory } from "@/components/DefiladeModDirectory";
import { TOTAL_DEFILADE_MODS } from "@/lib/defilade-data";

export const metadata = pageMetadata("/mods", {
  title: "Defilade Mods Directory & DefiladeSE Install Guide (Nexus Mods)",
  description:
    "Defilade mods with Nexus Mods listings and search links: DefiladeSE (F9 Mod Menu), The Great War (1916 WWI), FRAGILE, Call to Defilade, Demo Extended - Operations, and Rebel Faction Fix.",
});

const MOD_FAQS = [
  {
    q: "What is DefiladeSE and how do I open the Mod Menu?",
    a: "DefiladeSE (Defilade Script Extender) is the foundational mod loader required by most community overhauls. Once installed from Nexus Mods, press F9 in-game to open the Mod Configuration Menu.",
  },
  {
    q: "Are any mod files hosted on Defilade DB?",
    a: "No. View opens a Nexus Mods listing. Search opens results when a specific listing could not be confirmed. Check the author and supported game version before downloading.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MOD_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function ModsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Community Mods · Official Sources Only
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Defilade Mods &amp; DefiladeSE Guide
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Browse {TOTAL_DEFILADE_MODS} community entries. Some were made for the demo. Check Early Access compatibility on Nexus Mods.
        </p>
      </div>

      <DefiladeModDirectory />

      {/* v0.1.261+ Compatibility & Load-Order Checklist */}
      <section
        className="rounded-3xl border p-6 space-y-4"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            v0.1.261+ Mod Compatibility &amp; Load-Order Checklist
          </h2>
          <span className="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-accent)" }}>
            Early Access Verified
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-text)" }}>
                <th className="py-2 pr-4 font-semibold">Check / Load Step</th>
                <th className="py-2 pr-4 font-semibold">Focus Mod / System</th>
                <th className="py-2 font-semibold">What to Verify Before Launching</th>
              </tr>
            </thead>
            <tbody style={{ color: "var(--ap-muted)" }}>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <td className="py-2.5 pr-4 font-medium" style={{ color: "var(--ap-text)" }}>1. Loader First</td>
                <td className="py-2.5 pr-4">DefiladeSE (<code>F9</code> Menu)</td>
                <td className="py-2.5">Confirm DefiladeSE matches your live Steam Early Access build—old demo builds were decommissioned on Dec 19, 2026.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <td className="py-2.5 pr-4 font-medium" style={{ color: "var(--ap-text)" }}>2. Overhaul Hooks</td>
                <td className="py-2.5 pr-4">Call to Defilade</td>
                <td className="py-2.5">Re-check Nexus Mods update notes after <code>v0.1.256</code> Saved Games and <code>v0.1.261</code> Direct Fire (<code>F</code>) &amp; Tunnel Barracks updates, as custom structure/save hooks and LOD tweaks can conflict on mismatched versions.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <td className="py-2.5 pr-4 font-medium" style={{ color: "var(--ap-text)" }}>3. Save Safety</td>
                <td className="py-2.5 pr-4">Saved Games (<code>v0.1.256+</code>)</td>
                <td className="py-2.5">Start a fresh test skirmish after updating overhauls before overwriting long-running campaign or saved matches.</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-medium" style={{ color: "var(--ap-text)" }}>4. Crash Triage</td>
                <td className="py-2.5 pr-4">AMD RX 5000 / Mod Conflicts</td>
                <td className="py-2.5">If matches freeze or crash on load, disable overhauls one by one in <code>F9</code> and verify you are on <code>v0.1.261+</code> (includes an RX 5000 freeze fix attempt).</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px]" style={{ color: "var(--ap-muted)" }}>
          Official patch context:{" "}
          <a
            href="https://store.steampowered.com/news/app/5246700/view/268690734545110348"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            v0.1.261 Direct Fire &amp; Tunnel Barracks
          </a>{" "}
          ·{" "}
          <a
            href="https://store.steampowered.com/news/app/5246700/view/268690734545109778"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            v0.1.256 Saved Games
          </a>{" "}
          ·{" "}
          <a
            href="https://store.steampowered.com/news/app/5246700/view/268690734545109687"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Dec 19 Demo Decommissioned
          </a>
        </p>
      </section>

      <div
        className="flex items-start gap-2.5 rounded-2xl border p-4 text-xs leading-relaxed"
        style={{
          backgroundColor: "var(--ap-surface)",
          borderColor: "var(--ap-border)",
          color: "var(--ap-muted)",
        }}
      >
        <Wifi className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
        <p>
          <strong style={{ color: "var(--ap-text)" }}>Co-op / Community Mod Note:</strong>{" "}
          Use the same game build and mod versions as your group. For solo testing, the community <strong>DefiladeSE</strong> loader pairs with the Nexus <strong>Defilade Cheat and Sandbox Menu</strong> (<code>F9</code> settings / <code>F10</code> tactical Mod Dock). Check each listing for multiplayer support and <Link className="underline" href="/patch-notes-fixes">review the Early Access patches (incl. v0.1.261)</Link> before updating.
        </p>
      </div>

      <div
        className="flex items-start gap-2.5 rounded-2xl border p-4 text-xs leading-relaxed"
        style={{
          backgroundColor: "var(--ap-surface)",
          borderColor: "var(--ap-border)",
          color: "var(--ap-muted)",
        }}
      >
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" />
        <p>
          <strong style={{ color: "var(--ap-text)" }}>Safety Note:</strong>{" "}
          Defilade DB never re-hosts third-party DLLs or archives. Back up your save files before installing script extenders, and verify Early Access version compatibility on each Nexus Mods page.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/cheats-sandbox"
          className="inline-flex items-center rounded-full border px-4 py-2 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          F10 Cheats &amp; Sandbox Guide →
        </Link>
        <Link
          href="/base-building-trenches"
          className="inline-flex items-center rounded-full border px-4 py-2 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          FOB, Trenches &amp; Anti-AI Guide →
        </Link>
        <Link
          href="/supply-medics-prisoners"
          className="inline-flex items-center rounded-full border px-4 py-2 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Supply Lines, Medics &amp; Prisoners →
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
