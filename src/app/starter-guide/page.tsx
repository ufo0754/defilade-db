import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { OpeningChecklist } from "@/components/OpeningChecklist";

export const metadata = pageMetadata("/starter-guide", {
  title: "Defilade Beginner Starter Guide: Early Economy, FOBs & Winning Skirmishes",
  description:
    "How to beat the AI in Defilade: capture 2 flags early, lower AI supply to 50% while learning, stock 3 supply lorries per FOB, hold 3-story buildings with MG + RPG squads, and screen your tanks.",
});

const FAQS = [
  {
    q: "Why does the AI overwhelm me so quickly in Defilade?",
    a: "Your resource tick depends on holding capture flags. Send starting infantry to grab at least 2 flags right away, keep 3 supply lorries per base/FOB, and lower AI supply to 50% in skirmish settings while learning build orders.",
  },
  {
    q: "Which units are best for holding trenches and buildings?",
    a: "Use Machine Gunner squads and RPG/Anti-Tank teams to hold trenches and 3-story civilian buildings (which give extended sight and range). Save full rifle assault squads for pushing objectives.",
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

export default function StarterGuidePage() {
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
          Beginner Build Order
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Defilade Starter Guide: Economy, FOBs &amp; Survival
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Stop losing early skirmishes—lock down two capture flags, pivot production to a frontline FOB, and screen every armored push.
        </p>
      </div>

      <OpeningChecklist />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[22px] border p-6 space-y-2" style={cardStyle}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            1. Abandon Your Far Rear HQ
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Your starting HQ is too far behind the frontline. Once your first Forward Operating Base (FOB) is online and stocked with <strong style={{ color: "var(--ap-text)" }}>3 supply lorries</strong>, build a Barracks near the front so reinforcements arrive in seconds instead of minutes.
          </p>
        </div>

        <div className="rounded-[22px] border p-6 space-y-2" style={cardStyle}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            2. MG + RPG Garrison vs Assault Squads
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Full infantry squads cost more manpower and take longer to train—reserve them for assaults. Garrison <strong style={{ color: "var(--ap-text)" }}>3-story urban buildings</strong> and trenches with Machine Gunners and RPG teams for huge vision and fire-lane control.
          </p>
        </div>
      </div>

      <Link
        href="/"
        className="inline-flex rounded-full px-5 py-2.5 text-xs font-semibold text-black transition hover:opacity-90"
        style={{ backgroundColor: "var(--ap-accent)" }}
      >
        Open Squad Counter Planner →
      </Link>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <Link className="underline underline-offset-4" href="/base-building-trenches">Continue to the base building guide →</Link>
        <Link className="underline underline-offset-4" href="/supply-medics-prisoners">Supply lines, medics &amp; prisoners →</Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
