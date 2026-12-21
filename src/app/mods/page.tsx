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
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
