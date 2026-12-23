import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  // Update dates only when the page content or tool changes materially.

  return [
    { url: `${base}/`, lastModified: "2026-12-23", changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/mods`, lastModified: "2026-12-22", changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/supply-medics-prisoners`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/cheats-sandbox`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/base-building-trenches`, lastModified: "2026-12-19", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/starter-guide`, lastModified: "2026-12-16", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/game-modes-coop`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/system-requirements`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/factions`, lastModified: "2026-12-14", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/units-vehicles`, lastModified: "2026-12-19", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/rebels-tunnels-fortifications`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/tactics`, lastModified: "2026-12-18", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/drones-fpv-guide`, lastModified: "2026-12-19", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/controls-keybinds`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/patch-notes-fixes`, lastModified: "2026-12-21", changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/about`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.3 },
  ];
}
