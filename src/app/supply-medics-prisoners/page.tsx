import Link from "next/link";
import { Truck, HeartPulse, Flag, BookOpen } from "lucide-react";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import { buildPageJsonLd } from "@/lib/page-jsonld";

export const metadata = pageMetadata("/supply-medics-prisoners", {
  title: "Defilade Supply Lines, Medics & Prisoners Guide (v0.1.249–v0.1.261)",
  description:
    "How Defilade supply trucks, ammo resupply, wounded soldier medevac, ambulances, prisoners & surrender work—plus the v0.1.249 In-Game Wiki, H Stop order, floor labels & v0.1.256 Saved Games.",
});

const FAQS = [
  {
    q: "How do supply lines and supply trucks work in Defilade?",
    a: "Active firefights drain ammunition and supplies rapidly. Stage supply trucks behind terrain defilade near your Forward Operating Bases (FOBs)—many players recommend keeping roughly 3 supply lorries per frontline FOB—so ammo flows forward without exposing trucks to direct fire or drones.",
  },
  {
    q: "Can wounded soldiers be rescued and revived in Defilade?",
    a: "Yes. Defilade's autonomous soldier AI attempts to drag wounded squadmates out of direct fire into cover. Keeping ambulances and medics staged behind active trenches reduces permanent casualties and helps veteran squads survive longer skirmishes.",
  },
  {
    q: "Where can I check official unit costs, prisoner mechanics, and game modes in-game?",
    a: "Starting with patch v0.1.249, Defilade includes an integrated In-Game Wiki on the main menu covering every game mode, supply lines, orders, wounded/prisoner rules, unit ranks, and building/unit cost cards.",
  },
  {
    q: "What key stops units immediately and how do I save a match in progress?",
    a: "Press H with infantry, squads, or vehicles selected to halt and hold current ground (added in v0.1.249). To save a match, open the pause menu and use SAVE GAME / LOAD GAME (added in v0.1.256).",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const PAGE_LD = buildPageJsonLd({
  path: "/supply-medics-prisoners",
  name: "Defilade Supply Lines, Medics, Prisoners & Quick Controls Reference",
  description:
    "Consolidated Defilade field guide covering supply trucks, wounded soldier revival, prisoners/surrender, v0.1.249 In-Game Wiki, H Stop order, and v0.1.256 Saved Games.",
  lastReviewed: "2026-12-22",
  citations: [
    "https://store.steampowered.com/news/app/5246700/view/268690734545109372",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109778",
  ],
});

const QUICK_REFS = [
  { label: "In-Game Wiki", patch: "v0.1.249+", detail: "Main menu database covering game modes, supply lines, wounded/prisoner mechanics, ranks & cost cards." },
  { label: "H Key (Hold / Stop)", patch: "v0.1.249+", detail: "Immediately halts selected soldiers, squads, or vehicles and holds their current position." },
  { label: "Building Floor Labels", patch: "Early Access", detail: "Hovering infantry over multi-story buildings displays Ground, floor number, or Roof on the cursor." },
  { label: "Saved Games", patch: "v0.1.256+", detail: "Pause menu SAVE GAME and LOAD GAME for carrying longer matches across sessions." },
];

export default function SupplyMedicsPrisonersPage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Logistics · Triage · Prisoners · v0.1.249–v0.1.256
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Supply Lines, Medics &amp; Prisoners Guide
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Keep frontline squads fed with ammo, preserve veteran infantry through medevac,
          and navigate Defilade&apos;s wounded, prisoner, and in-game reference systems.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Truck className="h-5 w-5 text-[#f59e0b]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            1. Supply Lines &amp; Trucks
          </h2>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• Build a frontline FOB once you hold 2+ capture flags so supply travel distance stays short.</li>
            <li>• Stage roughly 3 supply lorries per active FOB (community starter rule of thumb) behind ridge cover.</li>
            <li>• Heavy mortars, artillery, and NATO combined-arms squads drain ammo quickly—escort trucks against recon drones.</li>
          </ul>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <HeartPulse className="h-5 w-5 text-[#ec4899]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            2. Wounded, Medics &amp; Revival
          </h2>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• Autonomous soldier AI dives from grenades and drags wounded teammates into nearby cover.</li>
            <li>• Park ambulances just behind active trench networks rather than on open roads.</li>
            <li>• Use smoke concealment before pulling downed troops back across exposed firing lanes.</li>
          </ul>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Flag className="h-5 w-5 text-[#38bdf8]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            3. Prisoners &amp; Morale
          </h2>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• Suppressed, isolated, or encircled infantry can break and surrender during close assaults.</li>
            <li>• Check the official main-menu <strong style={{ color: "var(--ap-text)" }}>In-Game Wiki</strong> (v0.1.249+) for current patch rules on prisoners, ranks, and unit behavior.</li>
            <li>• Avoid chasing retreating squads blindly into enemy defilade crossfires or un-scouted buildings.</li>
          </ul>
        </section>
      </div>

      <section className="rounded-[22px] border p-6 space-y-4" style={cardStyle}>
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" style={{ color: "var(--ap-accent)" }} />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Official Quick Reference (v0.1.249 – v0.1.256)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-text)" }}>
                <th className="py-2 pr-4 font-semibold">Feature</th>
                <th className="py-2 pr-4 font-semibold">Version</th>
                <th className="py-2 font-semibold">How to Use It</th>
              </tr>
            </thead>
            <tbody style={{ color: "var(--ap-muted)" }}>
              {QUICK_REFS.map((row) => (
                <tr key={row.label} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="py-2 pr-4 font-medium" style={{ color: "var(--ap-text)" }}>{row.label}</td>
                  <td className="py-2 pr-4 font-mono">{row.patch}</td>
                  <td className="py-2">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px]" style={{ color: "var(--ap-muted)" }}>
          Sources:{" "}
          <a
            href="https://store.steampowered.com/news/app/5246700/view/268690734545109372"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Official v0.1.249 (Wiki &amp; Stop Order)
          </a>{" "}
          ·{" "}
          <a
            href="https://store.steampowered.com/news/app/5246700/view/268690734545109778"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Official v0.1.256 (Saved Games)
          </a>
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/tactics"
          className="inline-flex rounded-full px-5 py-2.5 text-xs font-semibold text-black transition hover:opacity-90"
          style={{ backgroundColor: "var(--ap-accent)" }}
        >
          Trenches &amp; Cover Tactics →
        </Link>
        <Link
          href="/starter-guide"
          className="inline-flex rounded-full border px-5 py-2.5 text-xs font-semibold transition hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Beginner Starter Guide →
        </Link>
        <Link
          href="/mods"
          className="inline-flex rounded-full border px-5 py-2.5 text-xs font-semibold transition hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Mods Directory →
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
