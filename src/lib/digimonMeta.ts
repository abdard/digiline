export interface LevelOption {
  apiValue: string;
  dualLabel: string;
}

export const LEVEL_OPTIONS: LevelOption[] = [
  { apiValue: "Baby I", dualLabel: "Baby I · Fresh" },
  { apiValue: "Baby II", dualLabel: "Baby II · In-Training" },
  { apiValue: "Child", dualLabel: "Child · Rookie" },
  { apiValue: "Adult", dualLabel: "Adult · Champion" },
  { apiValue: "Perfect", dualLabel: "Perfect · Ultimate" },
  { apiValue: "Ultimate", dualLabel: "Ultimate · Mega" },
  { apiValue: "Armor", dualLabel: "Armor" },
  { apiValue: "Hybrid", dualLabel: "Hybrid" },
];

const LEVEL_MAP = new Map<string, string>(
  LEVEL_OPTIONS.map((item) => [item.apiValue.toLowerCase(), item.dualLabel])
);

export function formatDualLevel(apiLevel: string): string {
  const found = LEVEL_MAP.get(apiLevel.trim().toLowerCase());
  return found ?? apiLevel;
}

export const ATTRIBUTE_OPTIONS = [
  "Vaccine",
  "Virus",
  "Data",
  "Free",
  "Variable",
  "Unknown",
] as const;

export interface AttributeStyle {
  badgeClass: string;
  accentBarClass: string;
  dotHex: string;
}

export function getAttributeStyle(attribute?: string): AttributeStyle {
  const key = (attribute ?? "").toLowerCase();
  if (key === "vaccine") {
    return {
      badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
      accentBarClass: "bg-sky-600",
      dotHex: "#0284C7",
    };
  }
  if (key === "virus") {
    return {
      badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
      accentBarClass: "bg-rose-600",
      dotHex: "#E11D48",
    };
  }
  if (key === "data") {
    return {
      badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
      accentBarClass: "bg-amber-500",
      dotHex: "#D97706",
    };
  }
  if (key === "free") {
    return {
      badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
      accentBarClass: "bg-emerald-600",
      dotHex: "#059669",
    };
  }
  return {
    badgeClass: "bg-zinc-100 text-zinc-700 border-zinc-200",
    accentBarClass: "bg-zinc-600",
    dotHex: "#52525B",
  };
}

export interface AttributeMatchup {
  strongAgainst: string | null;
  weakAgainst: string | null;
}

export function getAttributeMatchup(attribute?: string): AttributeMatchup {
  const key = (attribute ?? "").toLowerCase();
  if (key === "vaccine") return { strongAgainst: "Virus", weakAgainst: "Data" };
  if (key === "virus") return { strongAgainst: "Data", weakAgainst: "Vaccine" };
  if (key === "data") return { strongAgainst: "Vaccine", weakAgainst: "Virus" };
  return { strongAgainst: null, weakAgainst: null };
}

export interface PartnerDeckEntry {
  id: number;
  name: string;
  image: string;
  attribute: string;
  level: string;
}

export interface DeckCoverage {
  hasVaccine: boolean;
  hasVirus: boolean;
  hasData: boolean;
  missingCore: string[];
  isBalanced: boolean;
}

export function analyzePartnerDeck(deck: PartnerDeckEntry[]): DeckCoverage {
  const attrs = new Set(deck.map((d) => d.attribute.toLowerCase()));
  const hasVaccine = attrs.has("vaccine");
  const hasVirus = attrs.has("virus");
  const hasData = attrs.has("data");

  const missingCore: string[] = [];
  if (!hasVaccine) missingCore.push("Vaccine");
  if (!hasVirus) missingCore.push("Virus");
  if (!hasData) missingCore.push("Data");

  return {
    hasVaccine,
    hasVirus,
    hasData,
    missingCore,
    isBalanced: missingCore.length === 0,
  };
}
