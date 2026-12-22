export type Locale = "id" | "en";

export interface UiCopy {
  subtitle: string;
  searchPlaceholder: string;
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
  attributeTriangleTitle: string;
  strongAgainst: string;
  weakAgainst: string;
  neutralMatchup: string;
  fieldsTitle: string;
  loreTitle: string;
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

// Note: Official Digimon terminology (Level, Attribute, Field, Skill, Evolution names)
// stays authentic and untouched in both ID and EN modes.
export const UI_COPY: Record<Locale, UiCopy> = {
  id: {
    subtitle: "Penjelajah Digivolution & Partner Deck",
    searchPlaceholder: "Cari Digimon (mis. Agumon, Gabumon, Omegamon)...",
    allLevels: "Semua Level",
    allAttributes: "Semua Attribute",
    xAntibodyOnly: "X-Antibody",
    randomDigimon: "Acak",
    resetFilter: "Reset",
    loadingCatalog: "Memuat katalog Digimon...",
    loadingDetail: "Membaca data Digivice...",
    emptyCatalog: "Tidak ada Digimon yang cocok dengan filter ini.",
    errorFetch: "Gagal mengambil data dari Digi-API.",
    retry: "Coba lagi",
    pageLabel: "Halaman",
    prevPage: "Sebelumnya",
    nextPage: "Berikutnya",
    selectPromptTitle: "Pilih Digimon untuk memulai",
    selectPromptDesc:
      "Klik kartu di katalog untuk melihat detail Attribute, Field, Skills, dan menelusuri cabang Digivolution.",
    backToCatalog: "Kembali ke Katalog",
    addToDeck: "Tambah ke Partner Deck",
    removeFromDeck: "Hapus dari Deck",
    deckFull: "Deck Penuh (3/3)",
    releaseYear: "Rilis",
    attributeTriangleTitle: "Segitiga Attribute",
    strongAgainst: "Unggul melawan",
    weakAgainst: "Lemah melawan",
    neutralMatchup: "Netral terhadap segitiga Vaccine / Virus / Data",
    fieldsTitle: "Fields",
    loreTitle: "Profil & Lore",
    noLore: "Deskripsi lore belum tersedia di Digi-API.",
    skillsTitle: "Skills",
    showAllSkills: "Lihat semua",
    showLessSkills: "Ringkas",
    evolutionTrailTitle: "Jejak Digivolution",
    clearTrail: "Bersihkan jejak",
    priorEvolutions: "Prior Evolutions",
    nextEvolutions: "Next Evolutions",
    searchEvolutionPlaceholder: "Filter cabang evolusi...",
    noEvolutions: "Tidak ada data cabang evolusi.",
    showAllEvolutions: "Tampilkan semua",
    showLessEvolutions: "Tampilkan ringkas",
    conditionLabel: "Syarat",
    partnerDeckTitle: "Partner Deck",
    deckBalanced: "Cakupan Vaccine / Virus / Data seimbang!",
    deckMissingPrefix: "Belum ada Attribute:",
    deckEmptyHint: "Pilih hingga 3 Digimon partner untuk cek keseimbangan tim.",
    clearDeck: "Kosongkan",
    totalEntries: "entri",
  },
  en: {
    subtitle: "Digivolution Explorer & Partner Deck",
    searchPlaceholder: "Search Digimon (e.g. Agumon, Gabumon, Omegamon)...",
    allLevels: "All Levels",
    allAttributes: "All Attributes",
    xAntibodyOnly: "X-Antibody",
    randomDigimon: "Random",
    resetFilter: "Reset",
    loadingCatalog: "Loading Digimon catalog...",
    loadingDetail: "Reading Digivice entry...",
    emptyCatalog: "No Digimon matched your current filters.",
    errorFetch: "Failed to fetch data from Digi-API.",
    retry: "Retry",
    pageLabel: "Page",
    prevPage: "Prev",
    nextPage: "Next",
    selectPromptTitle: "Select a Digimon to inspect",
    selectPromptDesc:
      "Pick any card from the catalog to inspect its Attribute, Fields, Skills, and trace branching Digivolutions.",
    backToCatalog: "Back to Catalog",
    addToDeck: "Add to Partner Deck",
    removeFromDeck: "Remove from Deck",
    deckFull: "Deck Full (3/3)",
    releaseYear: "Released",
    attributeTriangleTitle: "Attribute Triangle",
    strongAgainst: "Strong vs",
    weakAgainst: "Weak vs",
    neutralMatchup: "Neutral against the Vaccine / Virus / Data triangle",
    fieldsTitle: "Fields",
    loreTitle: "Profile & Lore",
    noLore: "No lore entry available from Digi-API.",
    skillsTitle: "Skills",
    showAllSkills: "Show all",
    showLessSkills: "Show less",
    evolutionTrailTitle: "Digivolution Trail",
    clearTrail: "Clear trail",
    priorEvolutions: "Prior Evolutions",
    nextEvolutions: "Next Evolutions",
    searchEvolutionPlaceholder: "Filter evolution branches...",
    noEvolutions: "No evolution branches listed.",
    showAllEvolutions: "Show all",
    showLessEvolutions: "Show compact",
    conditionLabel: "Condition",
    partnerDeckTitle: "Partner Deck",
    deckBalanced: "Full Vaccine / Virus / Data coverage!",
    deckMissingPrefix: "Missing Attribute:",
    deckEmptyHint: "Pick up to 3 partner Digimon to analyze Attribute balance.",
    clearDeck: "Clear",
    totalEntries: "entries",
  },
};
