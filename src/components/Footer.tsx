import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export function Footer() {
  return (
    <footer
      className="mt-auto border-t transition-colors"
      style={{
        backgroundColor: "var(--ap-footer-bg)",
        borderColor: "var(--ap-border)",
        color: "var(--ap-muted)",
      }}
    >
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2 space-y-2">
            <p
              className="text-sm font-semibold tracking-tight"
              style={{ color: "var(--ap-text)" }}
            >
              {SITE_CONFIG.name}
            </p>
            <p className="max-w-sm text-xs leading-relaxed">
              Unofficial tactical companion for Defilade (RBGames, Steam App ID
              5246700). Not affiliated with RBGames.
            </p>
          </div>

          <div>
            <p
              className="text-[11px] font-semibold"
              style={{ color: "var(--ap-text)" }}
            >
              Guides &amp; Tools
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs">
              <li>
                <Link href="/" className="hover:underline">
                  Squad Counter Planner
                </Link>
              </li>
              <li>
                <Link href="/mods" className="hover:underline">
                  Mods &amp; DefiladeSE Guide
                </Link>
              </li>
              <li>
                <Link href="/starter-guide" className="hover:underline">
                  Beginner Starter Guide
                </Link>
              </li>
              <li>
                <Link href="/game-modes-coop" className="hover:underline">
                  5 Modes, Co-op &amp; Roadmap
                </Link>
              </li>
              <li>
                <Link href="/system-requirements" className="hover:underline">
                  PC Specs &amp; Vulkan Checker
                </Link>
              </li>
              <li>
                <Link href="/factions" className="hover:underline">
                  West, East &amp; Rebels
                </Link>
              </li>
              <li>
                <Link href="/tactics" className="hover:underline">
                  Trenches, Supply &amp; Drones
                </Link>
              </li>
              <li>
                <Link href="/controls-keybinds" className="hover:underline">
                  Controls &amp; Squad Teams
                </Link>
              </li>
              <li>
                <Link href="/patch-notes-fixes" className="hover:underline">
                  Patch Notes &amp; Fixes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p
              className="text-[11px] font-semibold"
              style={{ color: "var(--ap-text)" }}
            >
              Info &amp; Network
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs">
              <li>
                <Link href="/about" className="hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:underline">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:underline">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Contact
                </Link>
              </li>
              {SITE_CONFIG.sisterSites.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:underline"
                    style={{ color: "var(--ap-accent)" }}
                  >
                    {s.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-8 flex flex-col items-center justify-between gap-2 border-t pt-5 text-[11px] sm:flex-row"
          style={{ borderColor: "var(--ap-border)" }}
        >
          <p>© 2026 {SITE_CONFIG.name}.</p>
          <p>Defilade Steam Early Access (Dec 2026).</p>
        </div>
      </div>
    </footer>
  );
}
