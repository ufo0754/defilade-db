export type FactionId = "west" | "east" | "rebels";
export type ThreatId = "armor" | "drones" | "entrenched" | "artillery";

export interface FactionInfo {
  id: FactionId;
  name: string;
  badge: string;
  doctrine: string;
  strengths: string[];
  watchout: string;
}

export const FACTIONS: FactionInfo[] = [
  {
    id: "west",
    name: "West",
    badge: "NATO / Combined Arms",
    doctrine:
      "Precision combined-arms force pairing disciplined infantry squads, Apache gunships, recon drones, and armored support.",
    strengths: [
      "Strong optical recon, sniper pairs & drone-spotted mortar precision",
      "High-impact air & anti-armor assets (Apache gunships, precision strikes)",
      "Playable across Early Access skirmish, Frontlines, and village conquest maps",
    ],
    watchout:
      "High-tech units burn supply fast—protect your supply trucks and forward outposts.",
  },
  {
    id: "east",
    name: "East",
    badge: "Heavy Firepower & Armor",
    doctrine:
      "Massed armored pushes, heavy artillery saturation, and resilient mechanized formations designed to overwhelm defensive lines.",
    strengths: [
      "Heavy armored columns & sustained indirect artillery pressure",
      "Strong area denial against static infantry trenches",
      "Expanded playable REDFOR rosters supported via community overhauls",
    ],
    watchout:
      "Vulnerable to flanking anti-armor ambushes and defilade crossfires when advancing without recon.",
  },
  {
    id: "rebels",
    name: "Rebels",
    badge: "Asymmetric & Guerrilla",
    doctrine:
      "Flexible irregular squads excelling in urban ambushes, trench networks, light technicals, and hit-and-run harassment.",
    strengths: [
      "Cost-effective infantry swarms for holding dense urban blocks & trenches",
      "Excels at close-range ambushes using terrain defilade and smoke",
      "Community mods like Rebel Faction Fix further expand custom skirmishes",
    ],
    watchout:
      "Struggles in open desert sightlines against heavy armor and gunships without AT cover.",
  },
];

export interface DefiladeMod {
  name: string;
  category: "Framework" | "Overhaul" | "Realism" | "Factions" | "Tools";
  highlight: string;
  requires: string;
  nexusQuery: string;
  detailUrl?: string;
}

export const VERIFIED_DEFILADE_MODS: DefiladeMod[] = [
  {
    name: "Defilade Script Extender & Mod Menu (DefiladeSE)",
    category: "Framework",
    highlight:
      "Core Script Extender, Mod Loader, and in-game F9 Mod Configuration Menu required by most community mods.",
    requires: "Base Game (Steam Early Access)",
    nexusQuery: "DefiladeSE",
    detailUrl: "https://www.nexusmods.com/defilade/mods/3",
  },
  {
    name: "The Great War (1916 WWI Total Conversion)",
    category: "Overhaul",
    highlight:
      "British Empire vs German Empire with Mark IV & A7V tanks, gas, flamethrowers, biplanes, uniforms & custom audio.",
    requires: "DefiladeSE",
    nexusQuery: "The Great War",
    detailUrl: "https://www.nexusmods.com/defilade/mods/54",
  },
  {
    name: "FRAGILE (Realism & Immersion Overhaul)",
    category: "Realism",
    highlight:
      "Adds hit locations, veteran growth, stress/shock systems, spreading smoke, scavenging & vehicle crew casualties.",
    requires: "DefiladeSE",
    nexusQuery: "FRAGILE",
    detailUrl: "https://www.nexusmods.com/defilade/mods/74",
  },
  {
    name: "Call to Defilade (Direct Control & REDFOR)",
    category: "Overhaul",
    highlight:
      "Shifts gameplay closer to Call to Arms with direct unit control, playable REDFOR, new units, buildings & FPS tweaks.",
    requires: "DefiladeSE",
    nexusQuery: "Call to Defilade",
    detailUrl: "https://www.nexusmods.com/defilade/mods/57",
  },
  {
    name: "Demo Extended — Operations",
    category: "Overhaul",
    highlight:
      "Adds dynamic war/operation progression, deck building, campaign constraints, and veteran unit awards.",
    requires: "DefiladeSE",
    nexusQuery: "Operations",
    detailUrl: "https://www.nexusmods.com/defilade/mods/29",
  },
  {
    name: "Rebel Faction Fix",
    category: "Factions",
    highlight:
      "Unlocks and stabilizes the Rebels faction roster for custom skirmish and sandbox matches.",
    requires: "DefiladeSE",
    nexusQuery: "Rebel Faction Fix",
    detailUrl: "https://www.nexusmods.com/defilade/mods/55",
  },
  {
    name: "Custom Unit Tab & Squad Formation Tools",
    category: "Tools",
    highlight:
      "Adds custom unit roster tabs, expanded squad formation spacing on drag-orders, and restricted keybind tweaks.",
    requires: "DefiladeSE",
    nexusQuery: "Defilade",
  },
  {
    name: "Tactical Cheat & Sandbox Menu (F10)",
    category: "Tools",
    highlight:
      "Press F10 for infinite Supply & Manpower, God Mode for infantry/vehicles/FOBs, live unit spawner, Fog of War & game speed.",
    requires: "DefiladeSE",
    nexusQuery: "Sandbox",
    detailUrl: "https://www.nexusmods.com/defilade/mods/1",
  },
  {
    name: "MapManager & Custom Map Presets (F6)",
    category: "Tools",
    highlight:
      "Press F6 to load custom community map presets, skirmish layouts, and map generation debug options.",
    requires: "DefiladeSE",
    nexusQuery: "MapManager",
    detailUrl: "https://www.nexusmods.com/defilade/mods/30",
  },
  {
    name: "Shift Fast Scroll (Camera Panning QoL)",
    category: "Tools",
    highlight:
      "Hold Shift while panning to dramatically speed up battlefield camera scrolling on large maps.",
    requires: "DefiladeSE",
    nexusQuery: "Fast Scroll",
    detailUrl: "https://www.nexusmods.com/defilade/mods/71",
  },
  {
    name: "Vehicle Reverse (R) & Crew Recovery",
    category: "Realism",
    highlight:
      "Adds quick reverse handling (R) to keep frontal armor facing threats plus infantry mounting/replacing incapacitated vehicle drivers.",
    requires: "DefiladeSE",
    nexusQuery: "Vehicle",
  },
  {
    name: "Bosch's Direct Control (Ground Vehicles)",
    category: "Overhaul",
    highlight:
      "Lightweight direct ground-vehicle control framework inspired by War Thunder and Call to Arms (released Dec 16).",
    requires: "DefiladeSE",
    nexusQuery: "Bosch Direct Control",
  },
  {
    name: "Defilade FPS Optimizer Mega-Battle Booster",
    category: "Tools",
    highlight:
      "Mitigates late-game physics slowdowns during massive battles by culling particle shadows and unlocking Godot Auto-LOD & Adaptive FSR.",
    requires: "DefiladeSE v1.1.3+",
    nexusQuery: "FPS Optimizer",
    detailUrl: "https://www.nexusmods.com/defilade/mods/106",
  },
  {
    name: "Defilade Ultrawide Support (21:9 / 32:9)",
    category: "Tools",
    highlight:
      "Fixes side black bars and HUD aspect bounds on 21:9, 32:9, and custom ultrawide resolutions without stretching.",
    requires: "DefiladeSE",
    nexusQuery: "Ultrawide",
    detailUrl: "https://www.nexusmods.com/defilade/mods/107",
  },
  {
    name: "Defilade Freecam Utility",
    category: "Tools",
    highlight:
      "Unlocks free-roaming cinematic camera movement for inspecting trenches, armor battles, and screenshots.",
    requires: "DefiladeSE v1.1.3+",
    nexusQuery: "Freecam",
    detailUrl: "https://www.nexusmods.com/defilade/mods/101",
  },
  {
    name: "US Forces – BLUFOR Overhaul",
    category: "Factions",
    highlight:
      "By UnicornCollective: expands BLUFOR with US troops, M1A2 Abrams, 3-man Javelin teams, F-35A, 20 custom meshes & seasonal camos.",
    requires: "DefiladeSE",
    nexusQuery: "US Forces BLUFOR Overhaul",
  },
  {
    name: "Rebel Overhaul – Expanded (ROE)",
    category: "Factions",
    highlight:
      "By Atlooos: adds Hell Cannon propane howitzers, SPG-9 Technicals, dug-in T-34 turrets, transport helis & electronic warfare jammers.",
    requires: "DefiladeSE",
    nexusQuery: "Rebel Overhaul Expanded",
  },
  {
    name: "Classic Warfare",
    category: "Overhaul",
    highlight:
      "By ophialacria: removes player ammo and manpower constraints for a streamlined traditional RTS experience.",
    requires: "DefiladeSE",
    nexusQuery: "Classic Warfare",
  },
  {
    name: "Early Access Air Defense Pack (Patriot & CIWS)",
    category: "Overhaul",
    highlight:
      "By ianrocket: adds placeable Patriot SAM batteries and 20mm CIWS turrets to intercept aircraft, rockets, mortars & drones.",
    requires: "DefiladeSE",
    nexusQuery: "Air Defense Patriot CIWS",
  },
  {
    name: "Smooth Camera Rotation",
    category: "Tools",
    highlight:
      "By brucie91: replaces default 90-degree camera snapping with fluid 360-degree RTS camera rotation.",
    requires: "DefiladeSE",
    nexusQuery: "Smooth Camera Rotation",
  },
];

export const TOTAL_DEFILADE_MODS = VERIFIED_DEFILADE_MODS.length;

export const HOME_FAQS = [
  {
    q: "When does Defilade release on Steam?",
    a: "Defilade (developed by RBGames, Steam App ID 5246700) launched into Steam Early Access on December 15, 2026. The earlier free Steam demo was officially decommissioned on December 19, 2026 because it became outdated compared to Early Access.",
  },
  {
    q: "How do I install Defilade mods safely?",
    a: "Start by installing Defilade Script Extender (DefiladeSE) from Nexus Mods, which adds the F9 Mod Configuration Menu and loads overhauls like The Great War, FRAGILE, and Call to Defilade. Defilade DB never re-hosts files—every link routes straight to Nexus Mods.",
  },
  {
    q: "What are the 3 factions in Defilade?",
    a: "Defilade features West (precision combined arms), East (heavy armor and artillery), and Rebels (asymmetric urban and trench warfare).",
  },
  {
    q: "How do supply lines and ambulances work in Defilade?",
    a: "Frontline squads constantly consume ammunition and take casualties. Protect your supply trucks, build Forward Operating Bases (FOBs) and outposts near the front, and pair ambulances with trench lines so autonomous soldiers can evacuate wounded teammates.",
  },
];
