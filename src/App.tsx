import { useCallback, useEffect, useState } from "react";
import { Users } from "lucide-react";
import {
  fetchDigimonDetail,
  fetchDigimonList,
  getRandomDigimonId,
  type DigimonDetail,
  type DigimonListItem,
} from "./lib/digiApi";
import type { PartnerDeckEntry, SavedEvolutionLine } from "./lib/digimonMeta";
import { UI_COPY, type Locale } from "./lib/i18n";
import { CatalogPanel } from "./components/CatalogPanel";
import { CompareModal } from "./components/CompareModal";
import { DetailPanel } from "./components/DetailPanel";
import type { TrailNode } from "./components/EvolutionNavigator";
import { PartnerDeckBar } from "./components/PartnerDeckBar";

const LOCALE_KEY = "digiline_locale";
const DECK_KEY = "digiline_partner_deck";
const RECENT_KEY = "digiline_recent";
const LINES_KEY = "digiline_saved_lines";

function readIdFromUrl(): number | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("id");
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  } catch {
    return null;
  }
}

function loadInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_KEY);
    return saved === "en" ? "en" : "id";
  } catch {
    return "id";
  }
}

function loadInitialDeck(): PartnerDeckEntry[] {
  try {
    const raw = localStorage.getItem(DECK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PartnerDeckEntry[];
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

function loadInitialRecent(): DigimonListItem[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as DigimonListItem[];
    return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
  } catch {
    return [];
  }
}

function loadInitialLines(): SavedEvolutionLine[] {
  try {
    const raw = localStorage.getItem(LINES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedEvolutionLine[];
    return Array.isArray(parsed) ? parsed.slice(0, 12) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(loadInitialLocale);
  const copy = UI_COPY[locale];

  // Catalog state
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [level, setLevel] = useState("");
  const [attribute, setAttribute] = useState("");
  const [xAntibody, setXAntibody] = useState(false);
  const [page, setPage] = useState(0);

  const [items, setItems] = useState<DigimonListItem[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState("");
  const [catalogTick, setCatalogTick] = useState(0);

  // URL-synced selected Digimon ID
  const [selectedId, setSelectedId] = useState<number | null>(readIdFromUrl);
  const [detail, setDetail] = useState<DigimonDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [detailTick, setDetailTick] = useState(0);
  const [trail, setTrail] = useState<TrailNode[]>([]);

  // Partner Deck, Saved Lines, Recently Viewed, Compare Modal
  const [deck, setDeck] = useState<PartnerDeckEntry[]>(loadInitialDeck);
  const [savedLines, setSavedLines] =
    useState<SavedEvolutionLine[]>(loadInitialLines);
  const [deckOpen, setDeckOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [recentlyViewed, setRecentlyViewed] =
    useState<DigimonListItem[]>(loadInitialRecent);

  const pushSelection = useCallback((id: number | null) => {
    setSelectedId(id);
    const url = new URL(window.location.href);
    if (id === null) {
      url.searchParams.delete("id");
    } else {
      url.searchParams.set("id", String(id));
    }
    window.history.pushState({ id }, "", url.toString());
  }, []);

  useEffect(() => {
    function handlePopState() {
      setSelectedId(readIdFromUrl());
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      // ignore
    }
  }, [locale]);

  useEffect(() => {
    try {
      localStorage.setItem(DECK_KEY, JSON.stringify(deck));
    } catch {
      // ignore
    }
  }, [deck]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewed));
    } catch {
      // ignore
    }
  }, [recentlyViewed]);

  useEffect(() => {
    try {
      localStorage.setItem(LINES_KEY, JSON.stringify(savedLines));
    } catch {
      // ignore
    }
  }, [savedLines]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(0);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const controller = new AbortController();
    setCatalogLoading(true);
    setCatalogError("");

    fetchDigimonList(
      {
        name: debouncedSearch,
        level,
        attribute,
        xAntibody,
        page,
        pageSize: 20,
      },
      controller.signal
    )
      .then((res) => {
        setItems(res.items);
        setTotalPages(res.totalPages);
        setTotalElements(res.totalElements);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setCatalogError("fetch_error");
      })
      .finally(() => {
        if (!controller.signal.aborted) setCatalogLoading(false);
      });

    return () => controller.abort();
  }, [debouncedSearch, level, attribute, xAntibody, page, catalogTick]);

  useEffect(() => {
    if (!selectedId) {
      setDetail(null);
      return;
    }
    const controller = new AbortController();
    setDetailLoading(true);
    setDetailError("");

    fetchDigimonDetail(selectedId, controller.signal)
      .then((data) => {
        setDetail(data);
        setTrail((prev) => {
          if (prev.length === 0) return [{ id: data.id, name: data.name }];
          const last = prev[prev.length - 1];
          if (last.id === data.id) return prev;
          return [...prev.slice(-7), { id: data.id, name: data.name }];
        });
        setRecentlyViewed((prev) => {
          const filtered = prev.filter((item) => item.id !== data.id);
          return [
            { id: data.id, name: data.name, image: data.image },
            ...filtered,
          ].slice(0, 6);
        });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setDetailError("detail_error");
      })
      .finally(() => {
        if (!controller.signal.aborted) setDetailLoading(false);
      });

    return () => controller.abort();
  }, [selectedId, detailTick]);

  const handleSelectFromCatalog = useCallback(
    (id: number) => {
      setTrail([]);
      pushSelection(id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [pushSelection]
  );

  const handleNavigateEvolution = useCallback(
    (id: number) => {
      pushSelection(id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [pushSelection]
  );

  const handleJumpTrail = useCallback(
    (index: number) => {
      setTrail((prev) => {
        const target = prev[index];
        if (target) pushSelection(target.id);
        return prev.slice(0, index + 1);
      });
    },
    [pushSelection]
  );

  const handleClearTrail = useCallback(() => {
    if (detail) {
      setTrail([{ id: detail.id, name: detail.name }]);
    } else {
      setTrail([]);
    }
  }, [detail]);

  const handleSaveTrail = useCallback(() => {
    if (trail.length < 2) return;
    const signature = trail.map((t) => t.id).join("-");
    setSavedLines((prev) => {
      if (prev.some((line) => line.id === signature)) return prev;
      return [
        { id: signature, steps: trail, savedAt: new Date().toISOString() },
        ...prev,
      ].slice(0, 12);
    });
  }, [trail]);

  const handleOpenSavedLine = useCallback(
    (line: SavedEvolutionLine) => {
      if (line.steps.length === 0) return;
      setTrail(line.steps);
      pushSelection(line.steps[line.steps.length - 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [pushSelection]
  );

  const handleToggleDeck = useCallback((target: DigimonDetail) => {
    setDeck((prev) => {
      const exists = prev.some((d) => d.id === target.id);
      if (exists) return prev.filter((d) => d.id !== target.id);
      if (prev.length >= 3) return prev;
      return [
        ...prev,
        {
          id: target.id,
          name: target.name,
          image: target.image,
          attribute: target.attributes[0] ?? "Unknown",
          level: target.levels[0] ?? "",
        },
      ];
    });
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchInput("");
    setDebouncedSearch("");
    setLevel("");
    setAttribute("");
    setXAntibody(false);
    setPage(0);
  }, []);

  const handleRandom = useCallback(() => {
    setTrail([]);
    pushSelection(getRandomDigimonId());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pushSelection]);

  const inDeck = detail ? deck.some((d) => d.id === detail.id) : false;

  return (
    <div className="min-h-screen bg-white text-[#141416] pb-16">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#ECECEF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => pushSelection(null)}
            className="text-lg font-bold tracking-tight text-[#141416] cursor-pointer"
          >
            DigiLine
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDeckOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-[#F5F5F7] hover:bg-[#EBEBEF] text-xs font-semibold text-[#141416] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" />
              <span>
                {copy.partnerDeckTitle} ({deck.length}/3)
              </span>
            </button>

            <div
              role="group"
              aria-label="Language"
              className="inline-flex rounded-lg bg-[#F5F5F7] p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLocale("id")}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                  locale === "id"
                    ? "bg-white text-[#141416] shadow-2xs"
                    : "text-[#8E8E95] hover:text-[#141416]"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-white text-[#141416] shadow-2xs"
                    : "text-[#8E8E95] hover:text-[#141416]"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-7">
        {selectedId === null ? (
          <CatalogPanel
            copy={copy}
            searchInput={searchInput}
            onSearchChange={setSearchInput}
            level={level}
            onLevelChange={(val) => {
              setLevel(val);
              setPage(0);
            }}
            attribute={attribute}
            onAttributeChange={(val) => {
              setAttribute(val);
              setPage(0);
            }}
            xAntibody={xAntibody}
            onXAntibodyToggle={() => {
              setXAntibody((prev) => !prev);
              setPage(0);
            }}
            onResetFilters={handleResetFilters}
            onRandomClick={handleRandom}
            recentlyViewed={recentlyViewed}
            items={items}
            totalElements={totalElements}
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
            loading={catalogLoading}
            error={catalogError}
            onRetry={() => setCatalogTick((t) => t + 1)}
            onSelect={handleSelectFromCatalog}
          />
        ) : (
          <DetailPanel
            locale={locale}
            copy={copy}
            detail={detail}
            loading={detailLoading}
            error={detailError}
            onRetry={() => setDetailTick((t) => t + 1)}
            onBack={() => pushSelection(null)}
            inDeck={inDeck}
            deckFull={deck.length >= 3}
            onToggleDeck={handleToggleDeck}
            onOpenCompare={() => setCompareOpen(true)}
            trail={trail}
            onNavigateEvolution={handleNavigateEvolution}
            onJumpTrail={handleJumpTrail}
            onClearTrail={handleClearTrail}
            onSaveTrail={handleSaveTrail}
          />
        )}
      </main>

      <PartnerDeckBar
        open={deckOpen}
        onClose={() => setDeckOpen(false)}
        locale={locale}
        copy={copy}
        deck={deck}
        savedLines={savedLines}
        onSelect={handleSelectFromCatalog}
        onOpenSavedLine={handleOpenSavedLine}
        onDeleteSavedLine={(id) =>
          setSavedLines((prev) => prev.filter((l) => l.id !== id))
        }
        onRemove={(id) => setDeck((prev) => prev.filter((d) => d.id !== id))}
        onClear={() => setDeck([])}
      />

      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        copy={copy}
        primary={detail}
      />
    </div>
  );
}
