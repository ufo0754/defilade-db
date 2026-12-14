"use client";

import { useState } from "react";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export function PcSpecChecker() {
  const [ramGb, setRamGb] = useState<number>(16);
  const [vramGb, setVramGb] = useState<number>(6);
  const [vulkanReady, setVulkanReady] = useState<boolean>(true);
  const [win64, setWin64] = useState<boolean>(true);

  const meetsMin = win64 && vulkanReady && ramGb >= 8 && vramGb >= 4;
  const meetsRec = meetsMin && ramGb >= 16 && vramGb >= 6;

  return (
    <section
      className="rounded-[24px] border p-5 sm:p-7 space-y-5"
      style={{
        backgroundColor: "var(--ap-surface)",
        borderColor: "var(--ap-border)",
      }}
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--ap-accent)" }}>
          Interactive Spec Check
        </p>
        <h2 className="mt-0.5 text-lg font-semibold tracking-tight" style={{ color: "var(--ap-text)" }}>
          Can Your PC Run Defilade?
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="rounded-2xl border p-4 space-y-2" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <span className="flex justify-between text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
            <span>System RAM</span>
            <strong style={{ color: "var(--ap-text)" }}>{ramGb} GB</strong>
          </span>
          <input
            type="range"
            min={4}
            max={64}
            step={4}
            value={ramGb}
            onChange={(e) => setRamGb(Number(e.target.value))}
            className="w-full accent-[#30d158]"
          />
        </label>

        <label className="rounded-2xl border p-4 space-y-2" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <span className="flex justify-between text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
            <span>GPU VRAM</span>
            <strong style={{ color: "var(--ap-text)" }}>{vramGb} GB</strong>
          </span>
          <input
            type="range"
            min={2}
            max={24}
            step={2}
            value={vramGb}
            onChange={(e) => setVramGb(Number(e.target.value))}
            className="w-full accent-[#30d158]"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2.5 text-xs">
        <button
          type="button"
          onClick={() => setVulkanReady((v) => !v)}
          className="rounded-full border px-3.5 py-1.5 font-semibold"
          style={{
            backgroundColor: vulkanReady ? "var(--ap-accent)" : "var(--ap-recessed)",
            borderColor: vulkanReady ? "var(--ap-accent)" : "var(--ap-border)",
            color: vulkanReady ? "#000000" : "var(--ap-muted)",
          }}
        >
          {vulkanReady ? "✓ Vulkan GPU Supported" : "✗ No Vulkan Support"}
        </button>
        <button
          type="button"
          onClick={() => setWin64((v) => !v)}
          className="rounded-full border px-3.5 py-1.5 font-semibold"
          style={{
            backgroundColor: win64 ? "var(--ap-accent)" : "var(--ap-recessed)",
            borderColor: win64 ? "var(--ap-accent)" : "var(--ap-border)",
            color: win64 ? "#000000" : "var(--ap-muted)",
          }}
        >
          {win64 ? "✓ Windows 10/11 64-bit" : "✗ Non-64-bit OS"}
        </button>
      </div>

      <div
        className="flex items-start gap-3 rounded-2xl border p-4 text-xs leading-relaxed"
        style={{
          backgroundColor: "var(--ap-recessed)",
          borderColor: "var(--ap-border)",
          color: "var(--ap-muted)",
        }}
      >
        {meetsMin ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#30d158]" />
        ) : (
          <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#ff453a]" />
        )}
        <p>
          <strong style={{ color: "var(--ap-text)" }}>
            {meetsRec
              ? "Ready (Recommended Tier): "
              : meetsMin
              ? "Playable (Minimum Tier): "
              : "Below Minimum Spec: "}
          </strong>
          {meetsRec
            ? "Your PC meets or exceeds recommended memory and Vulkan GPU specs for smooth large skirmishes."
            : meetsMin
            ? "Your PC meets Steam minimum requirements (8 GB RAM + 4 GB Vulkan GPU). Keep latest GPU drivers installed for Vulkan stability."
            : "Defilade requires Windows 10/11 64-bit, at least 8 GB RAM, and a 4 GB VRAM GPU with Vulkan support (GTX 1650 / RX 570 class)."}
        </p>
      </div>
    </section>
  );
}
