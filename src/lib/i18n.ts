export type Locale = "id" | "en";

export interface UiCopy {
  subtitle: string;
  searchPlaceholder: string;
  quickStarters: string;
  allLevels: string;
  allAttributes: string;
  xAntibodyOnly: string;
  randomDigimon: string;
  resetFilter: string;
  loadingCatalog: string;
  loadingDetail: string;
  emptyCatalog: string;
  errorFetch: string;
  retry: string;
  pageLabel: string;
  prevPage: string;
  nextPage: string;
  selectPromptTitle: string;
  selectPromptDesc: string;
  backToCatalog: string;
  addToDeck: string;
  removeFromDeck: string;
  deckFull: string;
  releaseYear: string;
  tabEvolution: string;
  tabProfile: string;
  tabSkills: string;
  attributeTriangleTitle: string;
  strongAgainst: string;
  weakAgainst: string;
  neutralMatchup: string;
  fieldsTitle: string;
  loreTitle: string;
  translatingNote: string;
  translatedBadge: string;
  noLore: string;
  skillsTitle: string;
  showAllSkills: string;
  showLessSkills: string;
  evolutionTrailTitle: string;
  clearTrail: string;
  priorEvolutions: string;
  nextEvolutions: string;
  searchEvolutionPlaceholder: string;
  noEvolutions: string;
  showAllEvolutions: string;
  showLessEvolutions: string;
  conditionLabel: string;
  partnerDeckTitle: string;
  deckBalanced: string;
  deckMissingPrefix: string;
  deckEmptyHint: string;
  clearDeck: string;
  totalEntries: string;
}

// Note: Official Digimon terminology (Digimon names, Level, Attribute, Field,
// Skill names, Prior/Next Evolutions) stays authentic in both ID and EN modes.
export const UI_COPY: Record<Locale, UiCopy> = {
  id: {
    subtitle: "Digivice Terminal · Penjelajah Digivolution",
    searchPlaceholder: "Cari Digimon (Agumon, Omegamon, Beelzemon)...",
    quickStarters: "Favorit:",
    allLevels: "Semua Level",
    allAttributes: "Semua Attribute",
    xAntibodyOnly: "X-Antibody",
    randomDigimon: "Acak",
    resetFilter: "Reset",
    loadingCatalog: "Memuat database Digital World...",
    loadingDetail: "Memindai data Digivice...",
    emptyCatalog: "Tidak ada Digimon yang cocok dengan filter ini.",
    errorFetch: "Gagal mengambil data dari Digi-API.",
    retry: "Coba lagi",
    pageLabel: "Hal",
    prevPage: "Prev",
    nextPage: "Next",
    selectPromptTitle: "Pilih Digimon untuk dipindai",
    selectPromptDesc:
      "Klik kartu di katalog atau pintasan favorit untuk memindai Attribute, Fields, Skills, dan jalur Digivolution.",
    backToCatalog: "Kembali ke Katalog",
    addToDeck: "Simpan ke Deck",
    removeFromDeck: "Di Partner Deck",
    deckFull: "Deck Penuh (3/3)",
    releaseYear: "Rilis",
    tabEvolution: "Digivolution",
    tabProfile: "Profil & Lore",
    tabSkills: "Skills",
    attributeTriangleTitle: "Segitiga Attribute",
    strongAgainst: "Unggul vs",
    weakAgainst: "Lemah vs",
    neutralMatchup: "Netral terhadap segitiga Vaccine / Virus / Data",
    fieldsTitle: "Fields",
    loreTitle: "Profil & Lore",
    translatingNote: "Menerjemahkan deskripsi ke Bahasa Indonesia...",
    translatedBadge: "ID · Terjemahan Otomatis",
    noLore: "Deskripsi lore belum tersedia di Digi-API.",
    skillsTitle: "Skills",
    showAllSkills: "Lihat semua",
    showLessSkills: "Ringkas",
    evolutionTrailTitle: "Jejak Digivolution",
    clearTrail: "Reset jejak",
    priorEvolutions: "Prior Evolutions",
    nextEvolutions: "Next Evolutions",
    searchEvolutionPlaceholder: "Filter cabang evolusi...",
    noEvolutions: "Tidak ada data cabang evolusi.",
    showAllEvolutions: "Tampilkan semua",
    showLessEvolutions: "Ringkas",
    conditionLabel: "Syarat",
    partnerDeckTitle: "Partner Deck",
    deckBalanced: "Segitiga Vaccine / Virus / Data lengkap!",
    deckMissingPrefix: "Kurang Attribute:",
    deckEmptyHint: "Pilih sampai 3 Digimon partner untuk cek keseimbangan Attribute.",
    clearDeck: "Kosongkan",
    totalEntries: "entri",
  },
  en: {
    subtitle: "Digivice Terminal · Digivolution Explorer",
    searchPlaceholder: "Search Digimon (Agumon, Omegamon, Beelzemon)...",
    quickStarters: "Popular:",
    allLevels: "All Levels",
    allAttributes: "All Attributes",
    xAntibodyOnly: "X-Antibody",
    randomDigimon: "Random",
    resetFilter: "Reset",
    loadingCatalog: "Loading Digital World database...",
    loadingDetail: "Scanning Digivice entry...",
    emptyCatalog: "No Digimon matched your current filters.",
    errorFetch: "Failed to fetch data from Digi-API.",
    retry: "Retry",
    pageLabel: "Page",
    prevPage: "Prev",
    nextPage: "Next",
    selectPromptTitle: "Select a Digimon to scan",
    selectPromptDesc:
      "Pick any card from the catalog or quick starters to inspect Attribute, Fields, Skills, and Digivolution branches.",
    backToCatalog: "Back to Catalog",
    addToDeck: "Add to Deck",
    removeFromDeck: "In Partner Deck",
    deckFull: "Deck Full (3/3)",
    releaseYear: "Released",
    tabEvolution: "Digivolution",
    tabProfile: "Profile & Lore",
    tabSkills: "Skills",
    attributeTriangleTitle: "Attribute Triangle",
    strongAgainst: "Strong vs",
    weakAgainst: "Weak vs",
    neutralMatchup: "Neutral against the Vaccine / Virus / Data triangle",
    fieldsTitle: "Fields",
    loreTitle: "Profile & Lore",
    translatingNote: "Translating...",
    translatedBadge: "EN · Official",
    noLore: "No lore entry available from Digi-API.",
    skillsTitle: "Skills",
    showAllSkills: "Show all",
    showLessSkills: "Show less",
    evolutionTrailTitle: "Digivolution Trail",
    clearTrail: "Reset trail",
    priorEvolutions: "Prior Evolutions",
    nextEvolutions: "Next Evolutions",
    searchEvolutionPlaceholder: "Filter evolution branches...",
    noEvolutions: "No evolution branches listed.",
    showAllEvolutions: "Show all",
    showLessEvolutions: "Compact",
    conditionLabel: "Condition",
    partnerDeckTitle: "Partner Deck",
    deckBalanced: "Full Vaccine / Virus / Data coverage!",
    deckMissingPrefix: "Missing Attribute:",
    deckEmptyHint: "Pick up to 3 partner Digimon to analyze Attribute balance.",
    clearDeck: "Clear",
    totalEntries: "entries",
  },
};
