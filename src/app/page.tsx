import Link from "next/link";
import {
  Package,
  Shield,
  Crosshair,
  Keyboard,
  Wrench,
  Terminal,
  Building2,
  Rocket,
  Users,
  Monitor,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import { SquadPlanner } from "@/components/SquadPlanner";
import { HOME_FAQS, TOTAL_DEFILADE_MODS } from "@/lib/defilade-data";
import { SITE_CONFIG } from "@/lib/site";

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_CONFIG.fullName,
    url: SITE_CONFIG.url,
    applicationCategory: "GameApplication",
    operatingSystem: "Any (Web Browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: SITE_CONFIG.description,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
];

const ICON_TILES = [
  { href: "/mods", icon: Package, color: "#30d158", label: "Mods", badge: String(TOTAL_DEFILADE_MODS) },
  { href: "/starter-guide", icon: Rocket, color: "#14b8a6", label: "Starter", badge: "5 Min" },
  { href: "/base-building-trenches", icon: Building2, color: "#f59e0b", label: "Base & FOB", badge: "🏗️" },
  { href: "/cheats-sandbox", icon: Terminal, color: "#22c55e", label: "Sandbox", badge: "F10" },
  { href: "/factions", icon: Shield, color: "#38bdf8", label: "Factions", badge: "3" },
  { href: "/tactics", icon: Crosshair, color: "#f97316", label: "Tactics", badge: "🛡️" },
  { href: "/game-modes-coop", icon: Users, color: "#0ea5e9", label: "Co-op", badge: "5 Modes" },
  { href: "/controls-keybinds", icon: Keyboard, color: "#a855f7", label: "Keys", badge: "⌨️" },
  { href: "/system-requirements", icon: Monitor, color: "#6366f1", label: "PC Specs", badge: "8 GB" },
  { href: "/patch-notes-fixes", icon: Wrench, color: "#f43f5e", label: "Patches", badge: "NEW" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON_LD ? JSON.stringify(JSON_LD) : "" }}
      />

      {/* Icon-First Minimal Hero */}
      <section className="space-y-3 text-center">
        <h1
          className="text-3xl font-semibold tracking-tight sm:text-5xl"
          style={{ color: "var(--ap-text)" }}
        >
          Defilade DB.
        </h1>
        <div
          className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold"
          style={{ color: "var(--ap-muted)" }}
        >
          <span
            className="rounded-full border px-3 py-1"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            🪖 3 Factions
          </span>
          <span
            className="rounded-full border px-3 py-1"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            📦 Mods
          </span>
          <span
            className="rounded-full border px-3 py-1"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            🛸 Drones
          </span>
          <span
            className="rounded-full border px-3 py-1"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            🎮 RTS
          </span>
        </div>
      </section>

      {/* Clean 10-Tile Universal Icon Launcher */}
      <section aria-label="Defilade Guides and Tools" className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {ICON_TILES.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center justify-center gap-2 rounded-[22px] border p-3.5 text-center transition-all hover:scale-[1.02]"
              style={{
                backgroundColor: "var(--ap-surface)",
                borderColor: "var(--ap-border)",
              }}
            >
              <span
                className="flex h-11 w-11 items-center justify-center rounded-2xl border transition-transform group-hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--ap-recessed)",
                  borderColor: "var(--ap-border)",
                  color: item.color,
                }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span
                className="text-xs font-semibold tracking-tight leading-none"
                style={{ color: "var(--ap-text)" }}
              >
                {item.label}
              </span>
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: "var(--ap-recessed)",
                  color: "var(--ap-muted)",
                }}
              >
                {item.badge}
              </span>
            </Link>
          );
        })}
      </section>

      {/* Flagship Interactive Tactical Squad Planner */}
      <SquadPlanner />

      {/* Collapsed Single-Line FAQ Drawer */}
      <details
        className="group rounded-[22px] border px-5 py-3.5"
        style={{
          backgroundColor: "var(--ap-surface)",
          borderColor: "var(--ap-border)",
        }}
      >
        <summary
          className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold"
          style={{ color: "var(--ap-muted)" }}
        >
          <span className="inline-flex items-center gap-2">
            <HelpCircle className="h-4 w-4" style={{ color: "var(--ap-accent)" }} />
            FAQ ({HOME_FAQS.length})
          </span>
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
        </summary>
        <div
          className="mt-3 divide-y border-t pt-2"
          style={{ borderColor: "var(--ap-border)" }}
        >
          {HOME_FAQS.map((item) => (
            <details key={item.q} className="py-3">
              <summary
                className="cursor-pointer list-none text-xs font-semibold"
                style={{ color: "var(--ap-text)" }}
              >
                {item.q}
              </summary>
              <p
                className="mt-1.5 text-xs leading-relaxed"
                style={{ color: "var(--ap-muted)" }}
              >
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </details>
    </div>
  );
}
