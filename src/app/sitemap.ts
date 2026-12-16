import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  const lastModified = "2026-12-16";

  return [
    { url: `${base}/`, lastModified, changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/mods`, lastModified, changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/cheats-sandbox`, lastModified, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/base-building-trenches`, lastModified, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/starter-guide`, lastModified, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/game-modes-coop`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/system-requirements`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/factions`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/tactics`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/controls-keybinds`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/patch-notes-fixes`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified, changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/terms`, lastModified, changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified, changeFrequency: "monthly", priority: 0.3 },
  ];
}
