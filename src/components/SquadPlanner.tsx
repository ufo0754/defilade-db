"use client";

import { trackGoal } from "./AnalyticsEvents";

import { useEffect, useState } from "react";
import { Shield, Crosshair, Truck, Radio, Link2 } from "lucide-react";
import type { FactionId, ThreatId } from "@/lib/defilade-data";

const FACTION_TABS: { id: FactionId; icon: string; label: string }[] = [
  { id: "west", icon: "🔵", label: "West" },
  { id: "east", icon: "🔴", label: "East" },
  { id: "rebels", icon: "🟡", label: "Rebels" },
];

const THREAT_TABS: { id: ThreatId; icon: string; label: string }[] = [
  { id: "armor", icon: "🛡️", label: "Armor" },
  { id: "drones", icon: "🛸", label: "Drones" },
  { id: "entrenched", icon: "🧱", label: "Trenches" },
  { id: "artillery", icon: "💥", label: "Artillery" },
];

type Scale = "skirmish" | "frontline" | "total";

const SCALE_MULT: Record<Scale, { label: string; mult: number }> = {
  skirmish: { label: "Small", mult: 1 },
  frontline: { label: "Medium", mult: 2 },
  total: { label: "Large", mult: 3 },
};

const COUNTER_LOADOUTS: Record<
  ThreatId,
  {
    headline: string;
    units: { role: string; baseCount: number; pct: number; color: string }[];
    tactic: string;
  }
> = {
  armor: {
    headline: "Anti-Armor Ambush & Defilade Crossfire",
    units: [
      { role: "AT Infantry & Specialists", baseCount: 2, pct: 40, color: "#f97316" },
      { role: "Recon / Drone Spotters", baseCount: 1, pct: 20, color: "#38bdf8" },
      { role: "Armor / Gunship Support", baseCount: 1, pct: 25, color: "#30d158" },
      { role: "Supply & Ambulance", baseCount: 1, pct: 15, color: "#f59e0b" },
    ],
    tactic:
      "Use terrain defilade and smoke to mask AT squads until enemy tanks commit past their infantry screen. Never engage heavy armor head-on across open ground.",
  },
  drones: {
    headline: "Layered Anti-Air & Dispersed Cover",
    units: [
      { role: "Anti-Air / Mobile SHORAD", baseCount: 2, pct: 38, color: "#30d158" },
      { role: "Dispersed Rifle Squads", baseCount: 2, pct: 32, color: "#38bdf8" },
      { role: "Counter-Recon Snipers", baseCount: 1, pct: 15, color: "#a855f7" },
      { role: "Ambulance & Ammo Truck", baseCount: 1, pct: 15, color: "#f59e0b" },
    ],
    tactic:
      "Spread squads across separate trenches and urban interiors so loitering munitions cannot wipe bunched infantry. Keep mobile anti-air tucked behind your FOB line.",
  },
  entrenched: {
    headline: "Smoke-Screen Breach & Indirect Suppression",
    units: [
      { role: "Mortar / Artillery Crews", baseCount: 2, pct: 35, color: "#ef4444" },
      { role: "Drone / Observer Spotters", baseCount: 1, pct: 20, color: "#38bdf8" },
      { role: "Assault / House-Clear Squads", baseCount: 2, pct: 30, color: "#30d158" },
      { role: "Supply Truck (Heavy Ammo)", baseCount: 1, pct: 15, color: "#f59e0b" },
    ],
    tactic:
      "Spot enemy trenches with recon drones first, pin defenders with mortar barrages, drop smoke across sightlines, then flank with assault infantry to clear buildings.",
  },
  artillery: {
    headline: "Mobile Counter-Battery & Deep Flanking",
    units: [
      { role: "Fast Recon & Drone Pilots", baseCount: 2, pct: 32, color: "#38bdf8" },
      { role: "Light Vehicles / Mechanized", baseCount: 2, pct: 35, color: "#30d158" },
      { role: "Counter-Battery Mortars / Air", baseCount: 1, pct: 20, color: "#ef4444" },
      { role: "Mobile Supply & Medevac", baseCount: 1, pct: 13, color: "#f59e0b" },
    ],
    tactic:
      "Relocate squads immediately after spotting enemy shells—never leave static blobs under zeroed-in fire. Use recon drones to locate rear battery positions for air or mortar strikes.",
  },
};

const FACTION_NOTE: Record<FactionId, string> = {
  west: "West Doctrine: Pair Apache gunships or precision observers with forward FOB ammo supply.",
  east: "East Doctrine: Mass armored spearheads behind heavy preparatory mortar barrages.",
  rebels: "Rebels Doctrine: Maximize dense urban cover, cheap trench squads & close-range flank ambushes.",
};

export function SquadPlanner() {
  const [faction, setFaction] = useState<FactionId>("west");
  const [threat, setThreat] = useState<ThreatId>("armor");
  const [scale, setScale] = useState<Scale>("frontline");

  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState("");

  useEffect(() => {
    const restore = () => {
      const params = new URLSearchParams(window.location.search);
      const side = FACTION_TABS.find(t => t.id === params.get("side"));
      const target = THREAT_TABS.find(t => t.id === params.get("threat"));
      const size = (Object.keys(SCALE_MULT) as Scale[]).find(k => k === params.get("size"));
      if (side && target && size) {
        setFaction(side.id);
        setThreat(target.id);
        setScale(size);
      }
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  const copyPlan = async () => {
    const url = new URL("/", window.location.origin);
    url.search = new URLSearchParams({ side: faction, threat, size: scale }).toString();
    url.hash = "planner";
    try {
      await navigator.clipboard.writeText(url.href);
      trackGoal("squad_link_copied");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setManualLink(url.href);
    }
  };

  const loadout = COUNTER_LOADOUTS[threat];
  const mult = SCALE_MULT[scale].mult;
  const totalSquads = loadout.units.reduce((acc, u) => acc + u.baseCount * mult, 0);

  return (
    <section id="planner"
      className="rounded-lg border p-5 sm:p-7 space-y-6"
      style={{
        backgroundColor: "var(--ap-surface)",
        borderColor: "var(--ap-border)",
      }}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-accent)",
            }}
          >
            <Crosshair className="h-4 w-4" />
          </span>
          <div>
            <h2
              className="text-base font-semibold tracking-tight sm:text-lg"
              style={{ color: "var(--ap-text)" }}
            >
              Squad Counter Planner
            </h2>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
              {loadout.headline}
            </p>
          </div>
        </div>

        {/* Scale Toggle */}
        <div
          className="inline-flex rounded-xl p-1"
          style={{ backgroundColor: "var(--ap-seg-bg)" }}
        >
          {(Object.keys(SCALE_MULT) as Scale[]).map((sKey) => {
            const active = scale === sKey;
            return (
              <button
                key={sKey}
                type="button"
                aria-pressed={active} data-track="squad_size" onClick={() => { setScale(sKey); setManualLink(""); setCopied(false); }}
                className="rounded-lg px-3 py-1 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: active
                    ? "var(--ap-seg-active)"
                    : "transparent",
                  color: active ? "var(--ap-seg-active-text)" : "var(--ap-muted)",
                }}
              >
                {SCALE_MULT[sKey].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selector Row: Faction + Enemy Threat */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div
          className="rounded-2xl border p-3.5 space-y-2"
          style={{
            backgroundColor: "var(--ap-recessed)",
            borderColor: "var(--ap-border)",
          }}
        >
          <p className="text-xs font-semibold" style={{ color: "var(--ap-muted)" }}>
            Faction
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {FACTION_TABS.map((f) => {
              const active = faction === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active} data-track="faction" onClick={() => { setFaction(f.id); setManualLink(""); setCopied(false); }}
                  className="rounded-xl border px-2 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: active
                      ? "var(--ap-accent)"
                      : "var(--ap-surface)",
                    borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                    color: active ? "var(--field-ink)" : "var(--ap-text)",
                  }}
                >
                  {f.icon} {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="rounded-2xl border p-3.5 space-y-2"
          style={{
            backgroundColor: "var(--ap-recessed)",
            borderColor: "var(--ap-border)",
          }}
        >
          <p className="text-xs font-semibold" style={{ color: "var(--ap-muted)" }}>
            Enemy Threat
          </p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {THREAT_TABS.map((t) => {
              const active = threat === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active} data-track="threat" onClick={() => { setThreat(t.id); setManualLink(""); setCopied(false); }}
                  className="rounded-xl border px-2 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: active
                      ? "var(--ap-accent)"
                      : "var(--ap-surface)",
                    borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                    color: active ? "var(--field-ink)" : "var(--ap-text)",
                  }}
                >
                  {t.icon} {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Visual Squad Composition Bars */}
      <div className="grid gap-3 sm:grid-cols-2">
        {loadout.units.map((u) => (
          <div
            key={u.role}
            className="rounded-2xl border p-4 space-y-2"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
            }}
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span style={{ color: "var(--ap-text)" }}>{u.role}</span>
              <span style={{ color: "var(--ap-text)" }}>×{u.baseCount * mult}</span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: "var(--ap-seg-bg)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${u.pct}%`, backgroundColor: u.color }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Compact Tactical Readout */}
      <div className="grid gap-3 sm:grid-cols-3 text-xs">
        <div
          className="flex items-center gap-2.5 rounded-2xl border p-3.5"
          style={{
            backgroundColor: "var(--ap-recessed)",
            borderColor: "var(--ap-border)",
          }}
        >
          <Shield className="h-4 w-4 flex-shrink-0 text-[#30d158]" />
          <div>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
              Total Force
            </p>
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>
              {totalSquads} Units / Squads
            </p>
          </div>
        </div>
        <div
          className="flex items-center gap-2.5 rounded-2xl border p-3.5"
          style={{
            backgroundColor: "var(--ap-recessed)",
            borderColor: "var(--ap-border)",
          }}
        >
          <Truck className="h-4 w-4 flex-shrink-0 text-[#f59e0b]" />
          <div>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
              Logistics Ratio
            </p>
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>
              {mult} Supply + {mult} Medevac
            </p>
          </div>
        </div>
        <div
          className="flex items-center gap-2.5 rounded-2xl border p-3.5"
          style={{
            backgroundColor: "var(--ap-recessed)",
            borderColor: "var(--ap-border)",
          }}
        >
          <Radio className="h-4 w-4 flex-shrink-0 text-[#38bdf8]" />
          <div>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
              FOB Priority
            </p>
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>
              Smoke + Defilade Cover
            </p>
          </div>
        </div>
      </div>

      <div
        className="rounded-2xl border p-4 text-xs leading-relaxed space-y-1"
        style={{
          backgroundColor: "var(--ap-recessed)",
          borderColor: "var(--ap-border)",
          color: "var(--ap-muted)",
        }}
      >
        <p>
          <strong style={{ color: "var(--ap-text)" }}>Tactical Play: </strong>
          {loadout.tactic}
        </p>
        <p style={{ color: "var(--ap-accent)" }}>{FACTION_NOTE[faction]}</p>
      </div>
      <div className="plan-share">
        <button type="button" data-track="copy_squad" onClick={copyPlan}>
          <Link2 size={16} aria-hidden="true" />
          <span aria-live="polite">{copied ? "Link copied" : "Copy squad link"}</span>
        </button>
        {manualLink && <input aria-label="Squad link" readOnly value={manualLink} onFocus={e => e.target.select()} />}
      </div>
    </section>
  );
}
