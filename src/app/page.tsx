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
  { href: "/mods", icon: Package, label: `Mods · ${TOTAL_DEFILADE_MODS}` },
  { href: "/starter-guide", icon: Rocket, label: "Starter" },
  { href: "/base-building-trenches", icon: Building2, label: "Base & FOB" },
  { href: "/cheats-sandbox", icon: Terminal, label: "Sandbox" },
  { href: "/factions", icon: Shield, label: "Factions" },
  { href: "/tactics", icon: Crosshair, label: "Tactics" },
  { href: "/game-modes-coop", icon: Users, label: "Co-op" },
  { href: "/controls-keybinds", icon: Keyboard, label: "Keys" },
  { href: "/system-requirements", icon: Monitor, label: "PC Specs" },
  { href: "/patch-notes-fixes", icon: Wrench, label: "Patches" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl sector px-4 py-5 sm:px-6 sm:py-7 space-y-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON_LD ? JSON.stringify(JSON_LD) : "" }}
      />

      {/* Icon-First Minimal Hero */}
      <section className="cover">
        <p>Field manual  /  Tactical RTS</p>
        <h1>Defilade DB.</h1>
        <p className="cover-purpose">Pick your faction and build a squad to counter armor, drones, trenches or artillery.</p>
        <a href="#planner">Squad planner <span aria-hidden="true">↓</span></a>
      </section>

      {/* Clean 10-Tile Universal Icon Launcher */}
      <section aria-label="Defilade Guides and Tools" className="launchers">
        {ICON_TILES.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="guide-tile">
              <Icon size={19} aria-hidden="true" />
              <span>{item.label}</span>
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
