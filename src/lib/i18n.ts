export type Locale = "id" | "en";

export interface UiCopy {
  subtitle: string;
  searchPlaceholder: string;
  recentlyViewed: string;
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
  backToCatalog: string;
  copyLink: string;
  linkCopied: string;
  compareButton: string;
  compareTitle: string;
  compareSearchPlaceholder: string;
  comparePickHint: string;
  compareAdvantage: string;
  compareNeutral: string;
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
  fieldClickHint: string;
  loreTitle: string;
  translatingNote: string;
  translatedBadge: string;
  noLore: string;
  skillsTitle: string;
  showAllSkills: string;
  showLessSkills: string;
  evolutionTrailTitle: string;
  saveTrail: string;
  trailSaved: string;
  savedLinesTitle: string;
  noSavedLines: string;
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
  exportDeckPng: string;
  exportingPng: string;
  clearDeck: string;
  totalEntries: string;
}

export const UI_COPY: Record<Locale, UiCopy> = {
  id: {
    subtitle: "Katalog & Penjelajah Digivolution",
    searchPlaceholder: "Cari Digimon (Agumon, Omegamon, Beelzemon)...",
    recentlyViewed: "Terakhir dilihat",
    allLevels: "Semua Level",
    allAttributes: "Semua Attribute",
    xAntibodyOnly: "X-Antibody",
    randomDigimon: "Acak",
    resetFilter: "Reset",
    loadingCatalog: "Memuat katalog Digimon...",
    loadingDetail: "Memuat profil Digimon...",
    emptyCatalog: "Tidak ada Digimon yang cocok dengan filter ini.",
    errorFetch: "Gagal mengambil data dari Digi-API.",
    retry: "Coba lagi",
    pageLabel: "Hal",
    prevPage: "Prev",
    nextPage: "Next",
    backToCatalog: "Kembali ke Katalog",
    copyLink: "Salin Link",
    linkCopied: "Tersalin",
    compareButton: "Bandingkan",
    compareTitle: "Bandingkan Digimon",
    compareSearchPlaceholder: "Cari Digimon pembanding...",
    comparePickHint: "Cari dan pilih Digimon kedua untuk dibandingkan berdampingan.",
    compareAdvantage: "Unggul Attribute",
    compareNeutral: "Matchup Attribute Netral",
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
    fieldClickHint: "klik untuk info",
    loreTitle: "Profil & Lore",
    translatingNote: "Menerjemahkan deskripsi ke Bahasa Indonesia...",
    translatedBadge: "ID · Terjemahan Otomatis",
    noLore: "Deskripsi lore belum tersedia di Digi-API.",
    skillsTitle: "Skills",
    showAllSkills: "Lihat semua",
    showLessSkills: "Ringkas",
    evolutionTrailTitle: "Jejak Digivolution",
    saveTrail: "Simpan Jalur",
    trailSaved: "Tersimpan",
    savedLinesTitle: "Jalur Evolusi Tersimpan",
    noSavedLines: "Belum ada jalur evolusi tersimpan. Telusuri cabang Digivolution lalu klik Simpan Jalur.",
    clearTrail: "Reset",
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
    exportDeckPng: "Unduh Kartu PNG",
    exportingPng: "Menyiapkan PNG...",
    clearDeck: "Kosongkan",
    totalEntries: "entri",
  },
  en: {
    subtitle: "Digimon Reference & Digivolution Explorer",
    searchPlaceholder: "Search Digimon (Agumon, Omegamon, Beelzemon)...",
    recentlyViewed: "Recently viewed",
    allLevels: "All Levels",
    allAttributes: "All Attributes",
    xAntibodyOnly: "X-Antibody",
    randomDigimon: "Random",
    resetFilter: "Reset",
    loadingCatalog: "Loading Digimon catalog...",
    loadingDetail: "Loading Digimon profile...",
    emptyCatalog: "No Digimon matched your current filters.",
    errorFetch: "Failed to fetch data from Digi-API.",
    retry: "Retry",
    pageLabel: "Page",
    prevPage: "Prev",
    nextPage: "Next",
    backToCatalog: "Back to Catalog",
    copyLink: "Copy Link",
    linkCopied: "Copied",
    compareButton: "Compare",
    compareTitle: "Compare Digimon",
    compareSearchPlaceholder: "Search second Digimon...",
    comparePickHint: "Search and select a second Digimon to compare side by side.",
    compareAdvantage: "Attribute Advantage",
    compareNeutral: "Neutral Attribute Matchup",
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
    fieldClickHint: "click for info",
    loreTitle: "Profile & Lore",
    translatingNote: "Translating...",
    translatedBadge: "EN · Official",
    noLore: "No lore entry available from Digi-API.",
    skillsTitle: "Skills",
    showAllSkills: "Show all",
    showLessSkills: "Show less",
    evolutionTrailTitle: "Digivolution Trail",
    saveTrail: "Save Line",
    trailSaved: "Saved",
    savedLinesTitle: "Saved Evolution Lines",
    noSavedLines: "No saved lines yet. Trace a Digivolution path and click Save Line.",
    clearTrail: "Reset",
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
    exportDeckPng: "Download PNG Card",
    exportingPng: "Rendering PNG...",
    clearDeck: "Clear",
    totalEntries: "entries",
  },
};
