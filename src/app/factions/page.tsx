import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { FACTIONS } from "@/lib/defilade-data";

export const metadata = pageMetadata("/factions", {
  title: "Defilade Factions Guide (2026): West vs East vs Rebels Comparison",
  description:
    "Compare all 3 playable Defilade factions—West, East, and Rebels—doctrine strengths, combined-arms roles, armor, air support, and weaknesses.",
});

export default function FactionsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Factions &amp; Doctrine
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          West, East &amp; Rebels Factions Guide
        </h1>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Defilade features 3 playable factions in Early Access (Dec 2026): West
          excels in precision combined-arms, optics, and air support; East
          emphasizes heavy armor, artillery volume, and durable mechanized
          pushes; Rebels specialize in low-cost asymmetric ambushes, mobile
          drones, and trench harassment.
        </p>
      </div>

      <div className="space-y-4">
        {FACTIONS.map((f) => (
          <section
            key={f.id}
            className="rounded-[24px] border p-6 space-y-3"
            style={{
              backgroundColor: "var(--ap-surface)",
              borderColor: "var(--ap-border)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
                {f.name}
              </h2>
              <span
                className="rounded-full px-3 py-1 text-[11px] font-semibold"
                style={{
                  backgroundColor: "var(--ap-recessed)",
                  color: "var(--ap-accent)",
                }}
              >
                {f.badge}
              </span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              {f.doctrine}
            </p>
            <ul className="space-y-1.5 text-xs" style={{ color: "var(--ap-text)" }}>
              {f.strengths.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
            <p className="text-xs pt-1" style={{ color: "#f59e0b" }}>
              Watchout: {f.watchout}
            </p>
          </section>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex rounded-full px-5 py-2.5 text-xs font-semibold text-black transition hover:opacity-90"
          style={{ backgroundColor: "var(--ap-accent)" }}
        >
          Open Interactive Squad Counter Planner →
        </Link>
        <Link
          href="/units-vehicles"
          className="inline-flex rounded-full border px-5 py-2.5 text-xs font-semibold transition hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Tanks &amp; KA-52 Helicopters →
        </Link>
        <Link
          href="/rebels-tunnels-fortifications"
          className="inline-flex rounded-full border px-5 py-2.5 text-xs font-semibold transition hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Rebels Tunnels &amp; Anti-FPV Nets →
        </Link>
      </div>
    </div>
  );
}
