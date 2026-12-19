import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Shield, Truck, Crosshair, Building2, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/base-building-trenches", {
  title:
    "Defilade Base Building, Trenches, FOB Supply & How to Beat Skirmish AI",
  description:
    "How to beat Defilade Skirmish AI: early FOB economy, MenCap manpower control (MG & RPG squads vs 9-man spam), trench lines, supply truck positioning, urban height range bonus, and smoke/drone combos.",
});

const BASE_FAQS = [
  {
    q: "Why is the Defilade Skirmish AI so hard and how do I beat it?",
    a: "Drop the AI difficulty to 50% or 75% while learning the pacing, immediately build extra Forward Operating Bases (FOBs) to keep Supply income flowing, and avoid spamming expensive 9-man infantry squads early—hold your opening trenches with cheaper MG and RPG specialist teams instead.",
  },
  {
    q: "Where should I place Supply Trucks, Ammo Trucks, and Forward Barracks?",
    a: "Keep Supply Trucks, Ammo Trucks, and Forward Barracks anchored directly behind your active trench perimeter out of enemy direct fire, so autonomous soldiers can rearm, reinforce, and evacuate wounded teammates without exposing logistics.",
  },
  {
    q: "How do urban buildings and smoke shells help win frontline fights?",
    a: "Multi-story civilian buildings grant extended line-of-sight and firing range for machine gun squads, while mortar smoke shells screen infantry advances across open ground toward contested capture flags.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: BASE_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function BaseBuildingTrenchesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          FOB Logistics · Trench Networks · Anti-AI Doctrine
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Defilade Base Building, Trenches &amp; Beating Skirmish AI
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Stop losing early skirmishes to manpower drain and AI rushes—master
          FOB placement, trench spacing, supply safety, and urban sightlines.
        </p>
      </div>

      {/* 4 Core Pillars */}
      <div className="grid gap-4 md:grid-cols-2">
        <section
          className="rounded-[22px] border p-6 space-y-2.5"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
          }}
        >
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#30d158]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              1. Opening Order vs. Punishing AI
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Tune Difficulty First:</strong> Drop Skirmish AI to <strong style={{ color: "var(--ap-text)" }}>50%–75%</strong> while learning FOB pacing.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Spam FOBs &amp; Max Lorries:</strong> Never rely on your main HQ alone—maxing supply lorries on outer FOBs can sustain ~500 supply/min even off a single capture point.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>200% AI Air Strike Counter:</strong> Community veteran meta for beating 200% AI banks ~1,960 supply to call repeated <strong>Air Strikes</strong> on enemy production buildings and HQs, forcing the AI to bleed tickets rebuilding.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Protect MenCap:</strong> Skip expensive full 9-man squads in minute 1; hold trenches with cheaper <strong style={{ color: "var(--ap-text)" }}>MG + RPG teams</strong>.</li>
          </ul>
        </section>

        <section
          className="rounded-[22px] border p-6 space-y-2.5"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
          }}
        >
          <div className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-[#f59e0b]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              2. Trench Lines &amp; Rear Logistics
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Trenches In Front of Buildings:</strong> Community guides warn that AI quickly suppresses squads trapped inside standard buildings—dig interlocking trenches <em>in front of</em> or around structures for better survivability, and place Forward Barracks near the frontline.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Safe Supply Pocket:</strong> Park Supply Trucks, Ammo Trucks &amp; Forward Barracks behind active trenches, never on exposed roads.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Layered Defenses:</strong> Pair MG emplacements, bunkers, and medic/ambulance stations for autonomous casualty recovery.</li>
          </ul>
        </section>

        <section
          className="rounded-[22px] border p-6 space-y-2.5"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
          }}
        >
          <div className="flex items-center gap-2">
            <Crosshair className="h-5 w-5 text-[#38bdf8]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              3. Drones, Smoke &amp; Urban High Ground
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Multi-Story Buildings:</strong> Garrison MG squads in tall civilian buildings for extended line-of-sight and firing range.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Smoke Before Advancing:</strong> Drop mortar smoke shells across open streets before pushing infantry onto contested flags.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Recon Drones:</strong> Spot hidden AT guns and enemy mortars before committing armored vehicles.</li>
          </ul>
        </section>

        <section
          className="rounded-[22px] border p-6 space-y-2.5"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
          }}
        >
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-[#a855f7]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              4. Mid-to-Late Base Infrastructure
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Main-Base Scaling:</strong> Once your frontline trenches stabilize, build Factories, Research Centers, and Helipads.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Combined Arms:</strong> Use heavy artillery and gunship support to crack entrenched enemy sectors before armor rolls in.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Reverse Armor:</strong> Keep frontal armor facing AT fire when backing vehicles out of danger (<code>R</code> reverse handling).</li>
          </ul>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/tactics"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#30d158] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90"
        >
          Tactics &amp; Defilade Cover Guide <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/cheats-sandbox"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          F10 Cheats &amp; Sandbox Mode
        </Link>
        <Link
          href="/rebels-tunnels-fortifications"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Rebels Tunnels &amp; Anti-FPV Nets
        </Link>
        <Link
          href="/starter-guide"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          5-Minute Starter Guide
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
