export const SITE_CONFIG = {
  name: "Defilade DB",
  fullName: "Defilade DB — Tactical Squad Planner, Mods & Factions Wiki",
  url: "https://www.defiladedb.com",
  description:
    "Free interactive Squad Counter Planner, verified Nexus Mods directory (DefiladeSE, The Great War, FRAGILE, Call to Defilade), Factions guide (West, East, Rebels), and Tactics Wiki for Defilade on Steam (App ID 5246700).",
  email: "hello@defiladedb.com",
  /** Set NEXT_PUBLIC_CLARITY_ID in Vercel env vars to enable Microsoft Clarity session recordings */
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "",
  /** Add verified official social profile URLs (X, YouTube, Steam Guide, etc.) once live */
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean) as readonly string[],
  steamAppId: "5246700",
  indexNowKey: "4d8a2f7c1e9b5036a4d2c8e1f7b3a904",
  sisterSites: [
    { name: "Dirt Town DB", url: "https://www.dirttowndb.com" },
    { name: "DataCenter Tycoon DB", url: "https://www.datacentertycoondb.com" },
    { name: "BankShot Daily", url: "https://www.bankshotdaily.com" },
  ],
};
