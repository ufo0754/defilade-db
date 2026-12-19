import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Shield, Crosshair, Plane, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/units-vehicles", {
  title:
    "Defilade Units, Tanks & Helicopters Guide (KA-52, Apache, Leopard 2A4, T-90)",
  description:
    "Defilade Early Access unit & vehicle overview: official patch additions (East KA-52 helicopter & One-Way Drone card in v0.1.246, Pop Smoke in v0.1.247) plus community-documented armor rosters and helipad unlock tips.",
});

const UNIT_FAQS = [
  {
    q: "How do you unlock and buy helicopters (Apache, Hind, KA-52) in Defilade?",
    a: "First construct a Research building in your base, then use a Digger unit to build a Helipad. Once the Helipad is complete, attack helicopters—including the East KA-52 added in Patch v0.1.246—become available to deploy from the ARMOUR / air support tray.",
  },
  {
    q: "What are the main tanks and IFVs for West and East in Defilade?",
    a: "West (BLUFOR) fields NATO combined-arms vehicles including the Leopard 2A4 main battle tank, M2 Bradley IFV, M113 carriers, AH-64 Apache gunships, and Black Hawk transport helicopters. East (REDFOR) anchors pushes with T-90 tanks, BMPs, Hind gunships, and the KA-52 attack helicopter.",
  },
  {
    q: "How does Vehicle Pop Smoke work after Patch v0.1.247?",
    a: "Vehicles now fire twin smoke grenades from launchers using POP SMOKE—and automatically pop smoke when reversing, under incoming missile fire, or dismounting infantry—blocking line-of-sight from enemy ATGM teams and rocket infantry.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: UNIT_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function UnitsVehiclesPage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Updated Dec 19, 2026 · Official Patch Notes (v0.1.250 / v0.1.246–247) + Community Guides
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Defilade Units, Armor &amp; Helicopters Guide
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Overview of official patch additions and{" "}
          <a className="underline" href="https://store.steampowered.com/news/app/5246700/view/268690734545109560" target="_blank" rel="noopener noreferrer">
            v0.1.250 balance stats
          </a>{" "}
          (tanks +20% HP &amp; 264 m vehicle range, BMP/Bradley +20% range, 250 m mortars, +15% AA) alongside faction rosters and helipad unlock tips.
        </p>
      </div>

      {/* Faction Vehicle Rosters */}
      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#38bdf8]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              West (BLUFOR)
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Main Armor:</strong> Leopard 2A4 MBT, M2 Bradley IFV, M113 APC.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Air Support:</strong> AH-64 Apache attack gunship &amp; Black Hawk transport.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Infantry Edge:</strong> Sniper pairs, mortar teams &amp; optical recon drones.</li>
          </ul>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Crosshair className="h-5 w-5 text-[#f43f5e]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              East (REDFOR)
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Main Armor:</strong> T-90 MBT, BMP mechanized carriers &amp; heavy artillery.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Air Support:</strong> Hind gunship + <strong style={{ color: "var(--ap-text)" }}>KA-52 Attack Helicopter</strong> (added in v0.1.246).</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Drones:</strong> Dedicated One-Way Drone card (v0.1.246).</li>
          </ul>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Plane className="h-5 w-5 text-[#f59e0b]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Rebels (Asymmetric)
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Core Roster:</strong> Cost-effective irregular infantry &amp; light technicals for dense urban/trench defense.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Official Patch (v0.1.246):</strong> Dedicated One-Way Drone deployment card.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Tunnel Warfare:</strong> Underground tunnel networks with surface hatches and subterranean combat.</li>
          </ul>
        </section>
      </div>

      {/* v0.1.250 Balance Snapshot */}
      <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Patch v0.1.250 Combat Balance Highlights (Official Steam Notes)
        </h2>
        <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Tanks (+20% HP, +10% Range):</strong> Require 3 frontal shells or 4 rockets to destroy; main gun reaches 115 m vs infantry and 264 m vs vehicles, and tanks now fire directly into buildings and rooftops.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>IFVs (BMP &amp; Bradley):</strong> +20% range on every gun (115 m cannon, 216 m / 194 m Skirmish missile). One tank shell destroys a BMP-3; Bradleys take 2.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Mortars, AA &amp; ATGM:</strong> Mortars reach 250 m (except Frontlines), air defence (Gepard, ZU-23, Kub, Verba) is +15% stronger, ATGM Team drops to 700 in Skirmish, and right-clicking enemies with vehicles now attacks from max range.</li>
        </ul>
      </section>

      {/* Helipad Unlock & Armor Survival */}
      <section className="rounded-[22px] border p-6 space-y-4" style={cardStyle}>
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          Helipad Unlock Flow &amp; Armor Survival Tips
        </h2>
        <ol className="space-y-2 text-xs leading-relaxed list-decimal pl-4" style={{ color: "var(--ap-muted)" }}>
          <li>
            <strong style={{ color: "var(--ap-text)" }}>Build Research First:</strong>{" "}
            Construct a Research Center in your main base to unlock high-tier air and armored structures.
          </li>
          <li>
            <strong style={{ color: "var(--ap-text)" }}>Deploy Helipad via Digger:</strong>{" "}
            Task an engineering/digger unit to build a Helipad safely behind your frontline anti-air cover.
          </li>
          <li>
            <strong style={{ color: "var(--ap-text)" }}>Buy Gunships (Apache / Hind / KA-52):</strong>{" "}
            Deploy attack helicopters from the ARMOUR tray. Note: transport helicopter embark/disembark pathing can still occasionally stall in Early Access—give clear flat landing zones.
          </li>
          <li>
            <strong style={{ color: "var(--ap-text)" }}>Use v0.1.247 Pop Smoke + Reverse:</strong>{" "}
            Trigger <code>POP SMOKE</code> when facing ATGM teams or backing out of urban crossfires so your frontal armor stays shielded.
          </li>
        </ol>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/rebels-tunnels-fortifications"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#30d158] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90"
        >
          Rebels Tunnels, IEDs &amp; Anti-FPV Nets <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/factions"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Full Factions Doctrine Comparison
        </Link>
        <Link
          href="/patch-notes-fixes"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          v0.1.247 &amp; v0.1.246 Patch Notes
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
