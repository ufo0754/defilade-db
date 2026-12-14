import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/about", {
  title: `About ${SITE_CONFIG.name} — Free Defilade Planner, Mods & Policy (2026)`,
  description: `Learn about ${SITE_CONFIG.name}: free zero-login Defilade (Steam App ID 5246700) tactical squad counter planner, official Nexus Mods index, patch notes tracking, and independence policy.`,
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-8 text-sm leading-relaxed">
      <header className="space-y-3">
        <p
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-accent)" }}
        >
          Site Overview &amp; Policy • Updated Dec 2026
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight"
          style={{ color: "var(--ap-text)" }}
        >
          About {SITE_CONFIG.name}
        </h1>
        <p style={{ color: "var(--ap-muted)" }}>
          {SITE_CONFIG.name} (<code>defiladedb.com</code>) is an independent,
          100% free tactical companion and database for the Steam RTS game{" "}
          <strong style={{ color: "var(--ap-text)" }}>Defilade</strong>{" "}
          (developed by RBGames, Steam App ID {SITE_CONFIG.steamAppId}). All
          interactive tools run locally in your browser with zero account or
          login required.
        </p>
      </header>

      <section className="space-y-2">
        <h2
          className="text-lg font-semibold"
          style={{ color: "var(--ap-text)" }}
        >
          Core Tools &amp; Verified Guides
        </h2>
        <p style={{ color: "var(--ap-muted)" }}>
          {SITE_CONFIG.name} provides the interactive Squad Counter Planner on
          the homepage, a{" "}
          <Link href="/factions" className="underline">
            West vs East vs Rebels Factions Guide
          </Link>
          , trench and drone{" "}
          <Link href="/tactics" className="underline">
            Tactics Guides
          </Link>
          , Early Access{" "}
          <Link href="/patch-notes-fixes" className="underline">
            Patch Notes
          </Link>
          , and a curated{" "}
          <Link href="/mods" className="underline">
            Mods Directory
          </Link>{" "}
          that routes directly to official author-maintained Nexus Mods pages
          (we never re-host third-party mod files).
        </p>
      </section>

      <section className="space-y-2">
        <h2
          className="text-lg font-semibold"
          style={{ color: "var(--ap-text)" }}
        >
          Independence, Privacy &amp; Contact
        </h2>
        <p style={{ color: "var(--ap-muted)" }}>
          {SITE_CONFIG.name} is an unofficial community resource and is not
          affiliated with or endorsed by RBGames. All game trademarks belong to
          their respective owners. Read our{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="underline">
            Terms
          </Link>
          , or send data updates to{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="underline">
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
