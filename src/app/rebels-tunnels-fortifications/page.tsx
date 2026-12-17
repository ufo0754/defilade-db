import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ShieldAlert, Layers, Radio, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/rebels-tunnels-fortifications", {
  title:
    "Defilade Rebels Tunnels (3.6m), IEDs, SCUD & Anti-FPV Netting Fortifications Guide",
  description:
    "Master Defilade Rebels underground tunnel networks (3.6m deep with hatches), hidden IED ambushes, SCUD & One-Way Drones, plus Camouflage Nets, Anti-FPV drone netting, bunkers, and tank traps.",
});

const REBELS_FAQS = [
  {
    q: "How do Rebels underground tunnels work in Defilade?",
    a: "Rebels can dig subterranean tunnel networks roughly 3.6 meters underground connected by surface hatches. Tunnels let cheaper Rebel infantry squads bypass open kill zones, evade artillery and air spotters, and pop up behind enemy armor or supply lines.",
  },
  {
    q: "How do you counter enemy FPV drones and air reconnaissance in Defilade?",
    a: "Combine Camouflage Nets (to conceal emplacements and vehicles from aerial recon) with Anti-FPV Drone Netting over critical trenches and artillery positions, supported by dispersed bunkers and vehicle Pop Smoke (v0.1.247).",
  },
  {
    q: "What are the Rebels faction's main strengths and trade-offs?",
    a: "Rebels gain discounted infantry cards, underground tunnels, hidden IEDs, dedicated One-Way Drones (v0.1.246), and SCUD missiles—at the cost of lacking elite Special Forces squads and heavy NATO/REDFOR armored columns.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: REBELS_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function RebelsTunnelsFortificationsPage() {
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
          Rebels Asymmetric Warfare · Fortifications · Anti-Drone Defense
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Rebels Tunnels, IEDs &amp; Anti-FPV Fortifications
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Use 3.6m underground tunnel hatches, hidden road IEDs, camouflage
          nets, and anti-FPV netting to outlast heavier NATO and East armies.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-3" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-[#f59e0b]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Rebels Underground Tunnels &amp; IEDs
            </h2>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>3.6m Subterranean Tunnels:</strong> Link rear supply pockets to frontline urban blocks via hidden hatches so squads survive heavy artillery barrages.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Hidden IED Choke Points:</strong> Seed road approaches and bridgeheads (especially against v0.1.242 Bridge Tanks) to cripple enemy armor columns.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Discounted Infantry &amp; Strikes:</strong> Trade elite Special Forces for cheap trench-holding numbers backed by One-Way Drones and SCUD strikes.</li>
          </ul>
        </section>

        <section className="rounded-[22px] border p-6 space-y-3" style={cardStyle}>
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#30d158]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Layered Engineering &amp; Anti-FPV Nets
            </h2>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Anti-FPV Drone Netting:</strong> Roof key trenches, bunkers, and high-value weapon teams to blunt suicide drone dives.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Camouflage Nets:</strong> Hide AT guns, mortars, and forward supply trucks from recon drones and Apache/KA-52 gunships.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Tank Traps &amp; Razor Wire:</strong> Funnel enemy IFVs into pre-sighted RPG crossfires while keeping your rear ambulance access clear.</li>
          </ul>
        </section>
      </div>

      <section className="rounded-[22px] border p-5 flex items-start gap-3" style={cardStyle}>
        <Radio className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <strong style={{ color: "var(--ap-text)" }}>Pro Tip (v0.1.247 Medics):</strong>{" "}
          Pair fortified trench bunkers with a nearby Ambulance—unarmed green-cross medics will now sprint into buildings and trenches under defensive smoke to evacuate wounded defenders automatically.
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/units-vehicles"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#30d158] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90"
        >
          Units, Tanks &amp; KA-52 Helicopters <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/base-building-trenches"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          FOB, Trenches &amp; Beat Skirmish AI
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
