"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

const STEPS = [
  {
    id: "ai-supply",
    label: "Set AI supply to 50% in Skirmish while learning build orders",
    tag: "Setup",
  },
  {
    id: "capture-2-flags",
    label: "Send starting infantry to grab the nearest 2 capture flags immediately",
    tag: "Economy",
  },
  {
    id: "front-fob",
    label: "Build a Forward Operating Base (FOB) + frontline Barracks (abandon far HQ)",
    tag: "FOB",
  },
  {
    id: "max-lorries",
    label: "Stock every base & FOB to max capacity (3 supply lorries) for ammo flow",
    tag: "Supply",
  },
  {
    id: "mg-rpg-defense",
    label: "Hold trenches & 3-story buildings with Machine Gunner + RPG squads",
    tag: "Defense",
  },
  {
    id: "screen-armor",
    label: "Pair tanks / IFVs (Bradleys) with infantry & excavators—never solo-rush",
    tag: "Armor",
  },
];

export function OpeningChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const toggle = (id: string) =>
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  const count = Object.values(done).filter(Boolean).length;

  return (
    <section
      className="rounded-[24px] border p-5 sm:p-7 space-y-4"
      style={{
        backgroundColor: "var(--ap-surface)",
        borderColor: "var(--ap-border)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p
            className="text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: "var(--ap-accent)" }}
          >
            Interactive Match Opener
          </p>
          <h2
            className="mt-0.5 text-lg font-semibold tracking-tight"
            style={{ color: "var(--ap-text)" }}
          >
            First 5 Minutes Checklist ({count}/{STEPS.length})
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setDone({})}
          className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium hover:opacity-80"
          style={{
            backgroundColor: "var(--ap-recessed)",
            borderColor: "var(--ap-border)",
            color: "var(--ap-muted)",
          }}
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="space-y-2">
        {STEPS.map((step) => {
          const checked = Boolean(done[step.id]);
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => toggle(step.id)}
              className="flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: checked ? "var(--ap-accent)" : "var(--ap-border)",
                color: checked ? "var(--ap-muted)" : "var(--ap-text)",
              }}
            >
              <span className="flex items-center gap-3">
                <span
                  className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border text-[10px] font-bold"
                  style={{
                    backgroundColor: checked ? "var(--ap-accent)" : "transparent",
                    borderColor: checked ? "var(--ap-accent)" : "var(--ap-muted)",
                    color: "#000000",
                  }}
                >
                  {checked ? "✓" : ""}
                </span>
                <span className={checked ? "line-through" : ""}>{step.label}</span>
              </span>
              <span
                className="hidden rounded px-2 py-0.5 text-[10px] font-semibold sm:inline"
                style={{
                  backgroundColor: "var(--ap-seg-bg)",
                  color: "var(--ap-muted)",
                }}
              >
                {step.tag}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
