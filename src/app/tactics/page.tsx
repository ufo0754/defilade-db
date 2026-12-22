import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";

export const metadata = pageMetadata("/tactics", {
  title: "Defilade Tactics Guide: Trenches, Supply Lines, Drones & Defilade Cover",
  description:
    "Master Defilade RTS combat: autonomous soldier cover & casualty evacuation, trench networks, FOB supply trucks & ambulances, smoke-screen assaults, and countering drones & armor.",
});

export default function TacticsPage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Field Manual
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Trenches, Supply Lines, Drones &amp; Cover Tactics
        </h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[22px] border p-6 space-y-2" style={cardStyle}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            1. Autonomous Soldier AI &amp; Defilade
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Soldiers automatically seek cover, dive away from grenades, vault low walls, and drag wounded squadmates to safety. Position squads behind terrain ridges (&ldquo;defilade&rdquo;) so enemy direct-fire armor cannot engage them from afar.
          </p>
        </div>

        <div className="rounded-[22px] border p-6 space-y-2" style={cardStyle}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            2. Connected Trench Networks &amp; FOBs
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Dig linked trenches around choke points and reinforce them with Forward Operating Bases (FOBs) and outposts. Use smoke screens + mortar suppression before advancing infantry to clear fortified houses.
          </p>
        </div>

        <div id="supply" className="rounded-[22px] border p-6 space-y-2" style={cardStyle}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            3. Supply Trucks, Ammo &amp; Ambulances
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Heavy firefights drain ammo fast. Keep your supply trucks (capped per base early on) running safely behind the frontline, balance economic income against ammo burn, and stage ambulances near active trenches for medevac.
          </p>
        </div>

        <div className="rounded-[22px] border p-6 space-y-2" style={cardStyle}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            4. Recon Drones, Spotters &amp; Air Support
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Pair drone pilots and observer teams with mortars and artillery to shell entrenched positions through fog of war. Keep mobile anti-air vehicles close to your rear line to intercept enemy gunships and drone swarms.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex rounded-full px-5 py-2.5 text-xs font-semibold text-black transition hover:opacity-90"
          style={{ backgroundColor: "var(--ap-accent)" }}
        >
          Build a Counter Squad →
        </Link>
        <Link
          href="/drones-fpv-guide"
          className="inline-flex rounded-full border px-5 py-2.5 text-xs font-semibold transition hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Drones, FPV &amp; Anti-Drone Guide →
        </Link>
        <Link
          href="/supply-medics-prisoners"
          className="inline-flex rounded-full border px-5 py-2.5 text-xs font-semibold transition hover:opacity-90"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Supply Lines, Medics &amp; Prisoners →
        </Link>
      </div>
    </div>
  );
}
