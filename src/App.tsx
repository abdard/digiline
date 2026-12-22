import { useCallback, useEffect, useState } from "react";
import { Cpu } from "lucide-react";
import {
  fetchDigimonDetail,
  fetchDigimonList,
  getRandomDigimonId,
  type DigimonDetail,
  type DigimonListItem,
} from "./lib/digiApi";
import type { PartnerDeckEntry } from "./lib/digimonMeta";
import { UI_COPY, type Locale } from "./lib/i18n";
import { CatalogPanel } from "./components/CatalogPanel";
import { DetailPanel } from "./components/DetailPanel";
import type { TrailNode } from "./components/EvolutionNavigator";
import { PartnerDeckBar } from "./components/PartnerDeckBar";

const LOCALE_KEY = "digiline_locale";
const DECK_KEY = "digiline_partner_deck";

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

  // Selected detail + Digivolution Trail
  const [selectedId, setSelectedId] = useState<number | null>(1);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const [detail, setDetail] = useState<DigimonDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [detailTick, setDetailTick] = useState(0);
  const [trail, setTrail] = useState<TrailNode[]>([]);

  // Partner Deck (max 3)
  const [deck, setDeck] = useState<PartnerDeckEntry[]>(loadInitialDeck);

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      // ignore storage quota errors
    }
  }, [locale]);

  useEffect(() => {
    try {
      localStorage.setItem(DECK_KEY, JSON.stringify(deck));
    } catch {
      // ignore storage quota errors
    }
  }, [deck]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(0);
    }, 320);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch catalog list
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
        pageSize: 18,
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

  // Fetch selected Digimon detail
  useEffect(() => {
    if (!selectedId) return;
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

  const handleSelectFromCatalog = useCallback((id: number) => {
    setTrail([]);
    setSelectedId(id);
    setMobileShowDetail(true);
  }, []);

  const handleNavigateEvolution = useCallback((id: number) => {
    setSelectedId(id);
    setMobileShowDetail(true);
  }, []);

  const handleJumpTrail = useCallback((index: number) => {
    setTrail((prev) => {
      const target = prev[index];
      if (target) setSelectedId(target.id);
      return prev.slice(0, index + 1);
    });
  }, []);

  const handleClearTrail = useCallback(() => {
    if (detail) {
      setTrail([{ id: detail.id, name: detail.name }]);
    } else {
      setTrail([]);
    }
  }, [detail]);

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
    setSelectedId(getRandomDigimonId());
    setMobileShowDetail(true);
  }, []);

  const inDeck = detail ? deck.some((d) => d.id === detail.id) : false;

  return (
    <div className="min-h-screen bg-[#F2F4F7] text-[#11151C] pb-12">
      {/* Digivice Header */}
      <header className="sticky top-0 z-30 bg-[#F2F4F7]/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#11151C] text-sky-400 flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h1
                className="text-lg font-bold tracking-tight leading-none text-slate-950"
                style={{ fontFamily: "var(--font-display)" }}
              >
                DigiLine
              </h1>
              <p className="text-[11px] text-slate-500 mt-0.5">{copy.subtitle}</p>
            </div>
          </div>

          {/* Bilingual ID / EN Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex rounded-xl bg-white border border-slate-200 p-0.5 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => setLocale("id")}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer ${
                locale === "id"
                  ? "bg-[#11151C] text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer ${
                locale === "en"
                  ? "bg-[#11151C] text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-5 space-y-5">
        {/* Partner Deck Bar */}
        <PartnerDeckBar
          copy={copy}
          deck={deck}
          onSelect={handleSelectFromCatalog}
          onRemove={(id) => setDeck((prev) => prev.filter((d) => d.id !== id))}
          onClear={() => setDeck([])}
        />

        {/* Split-View Workspace (Desktop) / Switchable View (Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div
            className={`lg:col-span-5 ${
              mobileShowDetail ? "hidden lg:block" : "block"
            }`}
          >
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
              items={items}
              totalElements={totalElements}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              loading={catalogLoading}
              error={catalogError}
              onRetry={() => setCatalogTick((t) => t + 1)}
              selectedId={selectedId}
              onSelect={handleSelectFromCatalog}
            />
          </div>

          <div
            className={`lg:col-span-7 lg:sticky lg:top-[76px] ${
              mobileShowDetail ? "block" : "hidden lg:block"
            }`}
          >
            <DetailPanel
              copy={copy}
              detail={detail}
              loading={detailLoading}
              error={detailError}
              onRetry={() => setDetailTick((t) => t + 1)}
              onBackMobile={() => setMobileShowDetail(false)}
              inDeck={inDeck}
              deckFull={deck.length >= 3}
              onToggleDeck={handleToggleDeck}
              trail={trail}
              onNavigateEvolution={handleNavigateEvolution}
              onJumpTrail={handleJumpTrail}
              onClearTrail={handleClearTrail}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
