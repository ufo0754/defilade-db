import { pageMetadata } from "@/lib/page-metadata";
import { PcSpecChecker } from "@/components/PcSpecChecker";

export const metadata = pageMetadata("/system-requirements", {
  title: "Defilade System Requirements (PC) & Vulkan GPU Checker",
  description:
    "Official Defilade PC system requirements on Steam (App 5246700): Windows 10/11 64-bit, i5-6500 / Ryzen 3 1300X, 8–16 GB RAM, 4 GB Vulkan GPU (GTX 1650 / RX 570), plus interactive spec checker.",
});

export default function SystemRequirementsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          PC Specs &amp; Vulkan
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Defilade System Requirements
        </h1>
      </div>

      <PcSpecChecker />

      <section
        className="rounded-[22px] border p-6 overflow-x-auto"
        style={{
          backgroundColor: "var(--ap-surface)",
          borderColor: "var(--ap-border)",
        }}
      >
        <table className="w-full min-w-[480px] text-left text-xs">
          <thead>
            <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
              <th className="py-2.5 pr-4 font-semibold">Component</th>
              <th className="py-2.5 pr-4 font-semibold">Minimum (Official Steam)</th>
              <th className="py-2.5 font-semibold">Recommended</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            <tr>
              <td className="py-3 pr-4 font-semibold">OS</td>
              <td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>Windows 10 (64-bit)</td>
              <td className="py-3" style={{ color: "var(--ap-muted)" }}>Windows 11 (64-bit)</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold">CPU</td>
              <td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>Intel Core i5-6500 / AMD Ryzen 3 1300X (4 cores)</td>
              <td className="py-3" style={{ color: "var(--ap-muted)" }}>Modern 6+ core CPU</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold">RAM</td>
              <td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>8 GB RAM</td>
              <td className="py-3" style={{ color: "var(--ap-muted)" }}>16 GB RAM</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold">GPU</td>
              <td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>4 GB VRAM + Vulkan (GTX 1650 / RX 570)</td>
              <td className="py-3" style={{ color: "var(--ap-muted)" }}>6+ GB VRAM Vulkan GPU</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
