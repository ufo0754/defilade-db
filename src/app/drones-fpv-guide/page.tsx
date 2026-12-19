import { GuideFaq } from "@/components/GuideFaq";
import { buildPageJsonLd } from "@/lib/page-jsonld";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Radio, ShieldAlert, Crosshair, Truck } from "lucide-react";

export const metadata = pageMetadata("/drones-fpv-guide", {
  title: "Defilade Drones, FPV Controls (FLY IT YOURSELF) & Anti-Drone Counter Guide",
  description:
    "How drones and FPV pilots work in Defilade (v0.1.249 FLY IT YOURSELF button, v0.1.246 One-Way Drone card, manual target deployment), countering enemy drones with AA, and avoiding ammo truck outpost explosions.",
});

const FAQS = [
  {
    q: "How do I manually fly or deploy a drone in Defilade?",
    a: "Select your drone operator or recon unit and click directly on an enemy target to force manual deployment if automated behavior stalls. As of Patch v0.1.249, drone operators also have a FLY IT YOURSELF button directly on their unit card so you can pilot a drone without opening the drone panel.",
  },
  {
    q: "How do I counter enemy drones and FPV strikes?",
    a: "Keep mobile Anti-Air (AA) vehicles near your frontline and rear staging areas once enemy tech opens up, use defilade cover behind ridges, and spread squads so a single FPV hit cannot wipe clustered infantry.",
  },
  {
    q: "Why did my garrisoned outpost explode when attacked?",
    a: "Community tactical reports warn against parking supply or ammo trucks directly beside occupied buildings or outposts—if enemy fire or a drone hits the truck, secondary explosions can wipe the garrison inside.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const PAGE_LD = buildPageJsonLd({
  path: "/drones-fpv-guide",
  name: "Defilade Drones, FPV Controls & Anti-Drone Counter Guide",
  description:
    "Guide to Defilade drone deployment, v0.1.249 FLY IT YOURSELF shortcut, v0.1.246 One-Way Drone cards, mobile AA counters, and supply truck safety.",
  lastReviewed: "2026-12-19",
  citations: [
    "https://store.steampowered.com/news/app/5246700/view/268690734545109560",
    "https://store.steampowered.com/news/app/5246700/view/268690734545109372",
    "https://store.steampowered.com/news/app/5246700/view/670636908128240204",
  ],
});

export default function DronesFpvGuidePage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_LD) }}
      />

      <div className="space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Drones · FPV Pilots · Anti-Air Counters · Verified Dec 18, 2026
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--ap-text)" }}
        >
          Defilade Drones, FPV Controls &amp; Counter Guide
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          <strong style={{ color: "var(--ap-text)" }}>Quick Answer:</strong>{" "}
          Select a drone operator and use the{" "}
          <a
            href="https://store.steampowered.com/news/app/5246700/view/268690734545109372"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            v0.1.249
          </a>{" "}
          <strong>FLY IT YOURSELF</strong> card button for direct control, or click an enemy target to force manual launch; counter enemy swarms with mobile AA vehicles and keep ammo trucks away from occupied outposts.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Radio className="h-5 w-5 text-[#38bdf8]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            1. Direct Control &amp; One-Way Drone Cards
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Official{" "}
            <a
              href="https://store.steampowered.com/news/app/5246700/view/268690734545109372"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Patch v0.1.249
            </a>{" "}
            added a <strong>FLY IT YOURSELF</strong> button directly on drone operator cards so you can take control without opening the drone panel. Per{" "}
            <a
              href="https://store.steampowered.com/news/app/5246700/view/670636908128240204"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Patch v0.1.246
            </a>
            , both East and Rebels also have a dedicated One-Way Drone deployment card.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Crosshair className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            2. Fixing Unresponsive Drone Deployment
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Community players note that automated drone behavior can occasionally hesitate depending on terrain or build. Select the operator directly, click the exact enemy vehicle or trench, and issue an explicit strike order—or click <strong>FLY IT YOURSELF</strong> for manual precision.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <ShieldAlert className="h-5 w-5 text-[#f59e0b]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            3. Countering Enemy Drones &amp; Low Aircraft
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Stage mobile Anti-Air (AA) vehicles behind your primary trench line to clear enemy recon and FPV drones—and per{" "}
            <a
              href="https://store.steampowered.com/news/app/5246700/view/268690734545109560"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Patch v0.1.250
            </a>
            , air defence (Gepard, ZU-23, Kub, and Verba) is now <strong>15% more effective</strong>. Well-positioned Anti-Tank (AT) and sniper/MG teams in elevated buildings also punish exposed advances and deter low-flying aircraft.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Truck className="h-5 w-5 text-[#f43f5e]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            4. Supply Truck Safety &amp; Beginner AI Pacing
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Community tip: <strong>never park supply/ammo trucks flush against buildings occupied by your troops</strong>—secondary explosions from a drone or mortar hit can wipe the garrison. While learning autonomous soldier macro (broad orders instead of over-microing), try lowering skirmish <strong>AI supply to 50%</strong>.
          </p>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/tactics"
          className="inline-flex rounded-full px-5 py-2.5 text-xs font-semibold text-black transition hover:opacity-90"
          style={{ backgroundColor: "var(--ap-accent)" }}
        >
          Trenches, Supply &amp; Cover Tactics →
        </Link>
        <Link
          href="/rebels-tunnels-fortifications"
          className="inline-flex rounded-full border px-5 py-2.5 text-xs font-semibold transition hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Rebels Anti-FPV Fortifications →
        </Link>
        <Link
          href="/patch-notes-fixes"
          className="inline-flex rounded-full border px-5 py-2.5 text-xs font-semibold transition hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Patch v0.1.249 &amp; v0.1.248 Notes →
        </Link>
      </div>

      <GuideFaq questions={FAQ_LD.mainEntity} />
    </div>
  );
}
