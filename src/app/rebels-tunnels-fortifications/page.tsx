import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ShieldAlert, Layers, Radio, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/rebels-tunnels-fortifications", {
  title:
    "Defilade Rebels Underground Tunnels, Ambushes & Anti-FPV Fortifications Guide",
  description:
    "How Defilade Rebels underground tunnel networks, v0.1.261 Tunnel Barracks (4× slower training, doorway cave-in risk), surface hatches, and layered Anti-FPV engineering defenses work.",
});

const REBELS_FAQS = [
  {
    q: "How do Rebels Tunnel Barracks work in Defilade (v0.1.261)?",
    a: "Press on a tunnel and drag toward the wall to dig an underground barracks. It trains squads 4× slower than a surface barracks and spawns them underground. Protect the entrance: if an enemy occupies the doorway uncontested, the Tunnel Barracks is destroyed with no refund.",
  },
  {
    q: "How do Rebels underground tunnels work in Defilade?",
    a: "Rebels feature an underground tunnel network with surface hatches and subterranean combat, letting irregular infantry squads bypass exposed fire lanes, shelter from artillery, and emerge near contested urban sectors or enemy flanks.",
  },
  {
    q: "How do you counter enemy FPV drones and air reconnaissance in Defilade?",
    a: "Combine Camouflage Nets (to conceal emplacements and vehicles from aerial recon) with Anti-FPV Drone Netting over key trenches and weapon teams, supported by dispersed bunkers and v0.1.247 vehicle Pop Smoke.",
  },
  {
    q: "What confirmed asymmetric tools do Rebels have in Early Access?",
    a: "Official Steam notes confirm underground tunnel systems with hatches, tunnel fighting, and a dedicated One-Way Drone card (added in Patch v0.1.246), making Rebels strong in close-range urban and trench ambushes.",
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
          Rebels Asymmetric Warfare · Underground Tunnels · Fortifications
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Rebels Tunnels &amp; Anti-FPV Fortifications
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Use underground tunnel hatches, urban ambush lanes, camouflage nets,
          and anti-FPV netting to hold ground against heavier armored factions.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-3" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-[#f59e0b]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Rebels Underground Tunnels &amp; Asymmetric Ambush
            </h2>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Underground Tunnel Network:</strong> Link rear supply pockets to frontline urban blocks via surface hatches so squads can move and fight underground under heavy artillery.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Tunnel Barracks (v0.1.261):</strong> Press on a tunnel and drag toward the wall to dig an underground barracks. Trains squads <strong>4× slower</strong> than surface barracks and spawns underground—destroyed with <strong>no refund</strong> if an enemy occupies the doorway uncontested.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Choke-Point Ambushes:</strong> Cover road approaches and riverbank bridgeheads (especially against v0.1.244 Bridge Tanks) with hidden AT and close-range infantry crossfires.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>One-Way Drone Card (v0.1.246):</strong> Use the dedicated Rebels One-Way Drone card to punish exposed enemy armor and artillery batteries.</li>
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
          <strong style={{ color: "var(--ap-text)" }}>Official Patch Notes ({" "}
            <a
              href="https://store.steampowered.com/news/app/5246700/view/268690734545110348"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
              style={{ color: "var(--ap-accent)" }}
            >
              v0.1.261 Tunnel Barracks
            </a>{" "}
            &amp; v0.1.247 Medics):</strong>{" "}
          Keep infantry guarding active Tunnel Barracks doorways to avoid losing them with no refund (v0.1.261), and pair fortified trench bunkers with a nearby Ambulance—unarmed green-cross medics sprint into buildings and trenches under defensive smoke to evacuate wounded defenders automatically (v0.1.247).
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
