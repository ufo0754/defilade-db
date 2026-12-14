import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors"
      style={{
        backgroundColor: "var(--ap-nav-bg)",
        borderColor: "var(--ap-border)",
      }}
    >
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
          style={{ color: "var(--ap-text)" }}
        >
          <span
            className="flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold tracking-tighter"
            style={{
              backgroundColor: "var(--ap-logo-bg)",
              color: "var(--ap-logo-text)",
            }}
          >
            DF
          </span>
          <span className="text-[13px] font-semibold tracking-tight">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <div className="flex items-center gap-3.5 sm:gap-5">
          <nav className="flex items-center gap-3.5 sm:gap-5">
            <Link
              href="/mods"
              className="text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: "var(--ap-accent)" }}
            >
              Mods
            </Link>
            <Link
              href="/factions"
              className="text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: "var(--ap-text)" }}
            >
              Factions
            </Link>
            <Link
              href="/tactics"
              className="hidden text-xs font-medium transition-opacity hover:opacity-70 sm:inline"
              style={{ color: "var(--ap-text)" }}
            >
              Tactics
            </Link>
            <Link
              href="/controls-keybinds"
              className="hidden text-xs font-medium transition-opacity hover:opacity-70 md:inline"
              style={{ color: "var(--ap-text)" }}
            >
              Keys
            </Link>
            <Link
              href="/patch-notes-fixes"
              className="hidden text-xs font-medium transition-opacity hover:opacity-70 sm:inline"
              style={{ color: "var(--ap-text)" }}
            >
              Patches
            </Link>
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
