import { describe, expect, it } from "vitest";
import {
  analyzePartnerDeck,
  compareAttributes,
  formatDualLevel,
  getAttributeMatchup,
} from "./digimonMeta";
import { UI_COPY } from "./i18n";

describe("DigiLine metadata helpers", () => {
  it("formats JP official levels into JP + EN dual labels", () => {
    expect(formatDualLevel("Child")).toBe("Child (Rookie)");
    expect(formatDualLevel("Adult")).toBe("Adult (Champion)");
    expect(formatDualLevel("Perfect")).toBe("Perfect (Ultimate)");
    expect(formatDualLevel("Ultimate")).toBe("Ultimate (Mega)");
    expect(formatDualLevel("Armor")).toBe("Armor");
  });

  it("computes the Vaccine > Virus > Data > Vaccine triangle accurately", () => {
    expect(getAttributeMatchup("Vaccine")).toEqual({
      strongAgainst: "Virus",
      weakAgainst: "Data",
    });
    expect(getAttributeMatchup("Virus")).toEqual({
      strongAgainst: "Data",
      weakAgainst: "Vaccine",
    });
    expect(getAttributeMatchup("Data")).toEqual({
      strongAgainst: "Vaccine",
      weakAgainst: "Virus",
    });
    expect(getAttributeMatchup("Free")).toEqual({
      strongAgainst: null,
      weakAgainst: null,
    });
  });

  it("compares two Digimon attributes accurately", () => {
    expect(compareAttributes("Vaccine", "Virus")).toBe("A");
    expect(compareAttributes("Vaccine", "Data")).toBe("B");
    expect(compareAttributes("Virus", "Data")).toBe("A");
    expect(compareAttributes("Vaccine", "Free")).toBe("neutral");
  });

  it("analyzes Partner Deck attribute coverage", () => {
    const partial = analyzePartnerDeck([
      { id: 1, name: "Agumon", image: "", attribute: "Vaccine", level: "Child" },
      { id: 2, name: "Gabumon", image: "", attribute: "Data", level: "Child" },
    ]);
    expect(partial.isBalanced).toBe(false);
    expect(partial.missingCore).toEqual(["Virus"]);

    const balanced = analyzePartnerDeck([
      { id: 1, name: "Agumon", image: "", attribute: "Vaccine", level: "Child" },
      { id: 2, name: "Gabumon", image: "", attribute: "Data", level: "Child" },
      { id: 3, name: "Guilmon", image: "", attribute: "Virus", level: "Child" },
    ]);
    expect(balanced.isBalanced).toBe(true);
    expect(balanced.missingCore).toEqual([]);
  });
});

describe("DigiLine bilingual UI copy (ID / EN)", () => {
  it("keeps identical keys and preserves Digimon terminology in Indonesian", () => {
    expect(Object.keys(UI_COPY.id).sort()).toEqual(
      Object.keys(UI_COPY.en).sort()
    );
    expect(UI_COPY.id.skillsTitle).toBe("Skills");
    expect(UI_COPY.id.priorEvolutions).toBe("Prior Evolutions");
    expect(UI_COPY.id.nextEvolutions).toBe("Next Evolutions");
    expect(UI_COPY.id.fieldsTitle).toBe("Fields");
    expect(UI_COPY.id.exportDeckPng).toBe("Unduh Kartu PNG");
  });
});
