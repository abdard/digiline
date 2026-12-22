export interface LevelOption {
  apiValue: string;
  dualLabel: string;
}

export const LEVEL_OPTIONS: LevelOption[] = [
  { apiValue: "Baby I", dualLabel: "Baby I (Fresh)" },
  { apiValue: "Baby II", dualLabel: "Baby II (In-Training)" },
  { apiValue: "Child", dualLabel: "Child (Rookie)" },
  { apiValue: "Adult", dualLabel: "Adult (Champion)" },
  { apiValue: "Perfect", dualLabel: "Perfect (Ultimate)" },
  { apiValue: "Ultimate", dualLabel: "Ultimate (Mega)" },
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
  dotHex: string;
}

export function getAttributeStyle(attribute?: string): AttributeStyle {
  const key = (attribute ?? "").toLowerCase();
  if (key === "vaccine") {
    return {
      badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
      dotHex: "#0066CC",
    };
  }
  if (key === "virus") {
    return {
      badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
      dotHex: "#D92D20",
    };
  }
  if (key === "data") {
    return {
      badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
      dotHex: "#D97706",
    };
  }
  if (key === "free") {
    return {
      badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
      dotHex: "#059669",
    };
  }
  return {
    badgeClass: "bg-zinc-100 text-zinc-700 border-zinc-200",
    dotHex: "#71717A",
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

export function compareAttributes(
  attrA?: string,
  attrB?: string
): "A" | "B" | "neutral" {
  const matchA = getAttributeMatchup(attrA);
  const b = (attrB ?? "").toLowerCase();
  if (matchA.strongAgainst && matchA.strongAgainst.toLowerCase() === b) {
    return "A";
  }
  if (matchA.weakAgainst && matchA.weakAgainst.toLowerCase() === b) {
    return "B";
  }
  return "neutral";
}

export interface PartnerDeckEntry {
  id: number;
  name: string;
  image: string;
  attribute: string;
  level: string;
}

export interface SavedEvolutionLine {
  id: string;
  steps: Array<{ id: number; name: string }>;
  savedAt: string;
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
