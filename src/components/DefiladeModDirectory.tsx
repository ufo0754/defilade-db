"use client";

import { useState, useMemo } from "react";
import { ExternalLink, Search } from "lucide-react";
import { VERIFIED_DEFILADE_MODS, type DefiladeMod } from "@/lib/defilade-data";

type Cat = "All" | DefiladeMod["category"];
const CATS: Cat[] = ["All", "Framework", "Overhaul", "Realism", "Factions", "Tools"];

function nexusUrl(query: string) {
  return `https://www.nexusmods.com/games/defilade/mods?keyword=${encodeURIComponent(
    query
  )}`;
}

export function DefiladeModDirectory() {
  const [cat, setCat] = useState<Cat>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return VERIFIED_DEFILADE_MODS.filter((m) => {
      if (cat !== "All" && m.category !== cat) return false;
      if (!term) return true;
      return (
        m.name.toLowerCase().includes(term) ||
        m.highlight.toLowerCase().includes(term)
      );
    });
  }, [cat, q]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href="https://www.nexusmods.com/games/defilade/mods"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-black transition hover:opacity-90"
          style={{ backgroundColor: "var(--ap-accent)" }}
        >
          Official Nexus Mods Hub <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href="https://store.steampowered.com/app/5246700/Defilade/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition hover:opacity-85"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
            color: "var(--ap-text)",
          }}
        >
          Steam Early Access <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATS.map((c) => {
            const active = cat === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className="rounded-full border px-3 py-1 text-xs font-semibold transition"
                style={{
                  backgroundColor: active
                    ? "var(--ap-accent)"
                    : "var(--ap-surface)",
                  borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                  color: active ? "#000000" : "var(--ap-muted)",
                }}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div
          className="flex items-center gap-2 rounded-xl border px-3 py-1.5 sm:w-56"
          style={{
            backgroundColor: "var(--ap-recessed)",
            borderColor: "var(--ap-border)",
          }}
        >
          <Search className="h-3.5 w-3.5" style={{ color: "var(--ap-muted)" }} />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search mods (DefiladeSE)..."
            className="w-full bg-transparent text-xs outline-none"
            style={{ color: "var(--ap-text)" }}
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((mod) => (
          <div
            key={mod.name}
            className="flex flex-col justify-between rounded-[22px] border p-5 space-y-3"
            style={{
              backgroundColor: "var(--ap-surface)",
              borderColor: "var(--ap-border)",
            }}
          >
            <div className="space-y-1.5">
              <span
                className="inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold uppercase"
                style={{
                  backgroundColor: "var(--ap-recessed)",
                  color: "var(--ap-accent)",
                }}
              >
                {mod.category}
              </span>
              <h3
                className="text-sm font-semibold"
                style={{ color: "var(--ap-text)" }}
              >
                {mod.name}
              </h3>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "var(--ap-muted)" }}
              >
                {mod.highlight}
              </p>
            </div>

            <div
              className="flex items-center justify-between gap-2 border-t pt-3"
              style={{ borderColor: "var(--ap-border)" }}
            >
              <span className="text-[11px]" style={{ color: "var(--ap-muted)" }}>
                Requires: {mod.requires}
              </span>
              <a
                href={mod.detailUrl ?? nexusUrl(mod.nexusQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-85"
                style={{
                  backgroundColor: "var(--ap-recessed)",
                  borderColor: "var(--ap-border)",
                  color: "var(--ap-accent)",
                }}
              >
                {mod.detailUrl ? "View on Nexus Mods" : "Search on Nexus Mods"} <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
