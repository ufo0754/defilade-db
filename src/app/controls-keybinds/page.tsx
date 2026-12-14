import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/controls-keybinds", {
  title: "Defilade Controls, Squad Splitting & Keybinds Guide",
  description:
    "Quick reference for Defilade RTS controls: unit selection, movement/attack orders, creating custom Alpha/Bravo sub-teams, and F9 DefiladeSE mod menu shortcut.",
});

const KEYS = [
  { key: "LMB", action: "Select Units / Drag Box", detail: "Click an individual squad icon or drag across the battlefield to select multiple units." },
  { key: "RMB", action: "Move / Attack / Interact", detail: "Issue movement orders, target enemy squads or armor, and enter buildings/trenches." },
  { key: "Create Team", action: "Split Starting Squads", detail: "Select a unit icon, choose a sub-team designation (e.g. Alpha), and click Create Team in the lower-left UI panel." },
  { key: "F9", action: "DefiladeSE Mod Menu", detail: "Opens the in-game Mod Configuration Menu when Defilade Script Extender (DefiladeSE) is installed." },
];

export default function ControlsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
          Controls &amp; Commands
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Controls, Squad Splitting &amp; Keybinds
        </h1>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {KEYS.map((item) => (
          <div
            key={item.key}
            className="flex items-start gap-3.5 rounded-[22px] border p-5"
            style={{
              backgroundColor: "var(--ap-surface)",
              borderColor: "var(--ap-border)",
            }}
          >
            <kbd
              className="min-w-[60px] rounded-lg border px-2.5 py-1.5 text-center text-xs font-bold"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: "var(--ap-border)",
                color: "var(--ap-accent)",
              }}
            >
              {item.key}
            </kbd>
            <div className="space-y-1">
              <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
                {item.action}
              </h2>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
