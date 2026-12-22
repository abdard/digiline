import { memo } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, Search, Shuffle } from "lucide-react";
import type { DigimonListItem } from "../lib/digiApi";
import { ATTRIBUTE_OPTIONS, LEVEL_OPTIONS } from "../lib/digimonMeta";
import type { UiCopy } from "../lib/i18n";

interface GalleryCardProps {
  item: DigimonListItem;
  onSelect: (id: number) => void;
}

const GalleryCard = memo(function GalleryCard({
  item,
  onSelect,
}: GalleryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      className="gallery-item group text-left rounded-2xl border border-[#ECECEF] bg-white p-3.5 hover:border-[#141416] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
    >
      <div className="aspect-square flex items-center justify-center overflow-hidden p-2 mb-3">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain group-hover:scale-[1.04] transition-transform duration-200"
        />
      </div>
      <p className="text-[11px] text-[#8E8E95] tabular-nums">
        #{String(item.id).padStart(4, "0")}
      </p>
      <p className="text-sm font-semibold text-[#141416] truncate mt-0.5">
        {item.name}
      </p>
    </button>
  );
});

interface CatalogPanelProps {
  copy: UiCopy;
  searchInput: string;
  onSearchChange: (val: string) => void;
  level: string;
  onLevelChange: (val: string) => void;
  attribute: string;
  onAttributeChange: (val: string) => void;
  xAntibody: boolean;
  onXAntibodyToggle: () => void;
  onResetFilters: () => void;
  onRandomClick: () => void;
  recentlyViewed: DigimonListItem[];
  items: DigimonListItem[];
  totalElements: number;
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
  loading: boolean;
  error: string;
  onRetry: () => void;
  onSelect: (id: number) => void;
}

export function CatalogPanel({
  copy,
  searchInput,
  onSearchChange,
  level,
  onLevelChange,
  attribute,
  onAttributeChange,
  xAntibody,
  onXAntibodyToggle,
  onResetFilters,
  onRandomClick,
  recentlyViewed,
  items,
  totalElements,
  page,
  totalPages,
  onPageChange,
  loading,
  error,
  onRetry,
  onSelect,
}: CatalogPanelProps) {
  const hasFilter = Boolean(searchInput.trim() || level || attribute || xAntibody);

  return (
    <section className="space-y-6">
      {/* Clean Search & Filter Bar */}
      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8E8E95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-[#F5F5F7] text-[#141416] placeholder:text-[#8E8E95] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0066CC]/30 border border-transparent focus:border-[#0066CC]/40 transition-all"
            />
          </div>

          <button
            type="button"
            onClick={onRandomClick}
            className="px-4 py-2.5 rounded-xl border border-[#E4E4E8] bg-white text-sm font-medium text-[#141416] hover:bg-[#F5F5F7] transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Shuffle className="w-4 h-4" />
            <span className="hidden sm:inline">{copy.randomDigimon}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label={copy.allLevels}
            value={level}
            onChange={(e) => onLevelChange(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-[#F5F5F7] text-xs font-medium text-[#141416] focus:outline-none focus:ring-2 focus:ring-[#0066CC]/30 cursor-pointer"
          >
            <option value="">{copy.allLevels}</option>
            {LEVEL_OPTIONS.map((opt) => (
              <option key={opt.apiValue} value={opt.apiValue}>
                {opt.dualLabel}
              </option>
            ))}
          </select>

          <select
            aria-label={copy.allAttributes}
            value={attribute}
            onChange={(e) => onAttributeChange(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-[#F5F5F7] text-xs font-medium text-[#141416] focus:outline-none focus:ring-2 focus:ring-[#0066CC]/30 cursor-pointer"
          >
            <option value="">{copy.allAttributes}</option>
            {ATTRIBUTE_OPTIONS.map((attr) => (
              <option key={attr} value={attr}>
                {attr}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onXAntibodyToggle}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              xAntibody
                ? "bg-[#0066CC] text-white"
                : "bg-[#F5F5F7] text-[#141416] hover:bg-[#EBEBEF]"
            }`}
          >
            {copy.xAntibodyOnly}
          </button>

          {hasFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#686870] hover:text-[#141416] inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{copy.resetFilter}</span>
            </button>
          )}

          <span className="ml-auto text-xs text-[#8E8E95] tabular-nums">
            {totalElements.toLocaleString()} {copy.totalEntries}
          </span>
        </div>

        {/* Quiet Recently Viewed Strip (only when non-empty) */}
        {recentlyViewed.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-0.5">
            <span className="text-xs text-[#8E8E95] shrink-0">
              {copy.recentlyViewed}:
            </span>
            {recentlyViewed.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSelect(entry.id)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#ECECEF] bg-white hover:border-[#141416] text-xs font-medium text-[#141416] shrink-0 transition-colors cursor-pointer"
              >
                {entry.image && (
                  <img
                    src={entry.image}
                    alt={entry.name}
                    className="w-4 h-4 object-contain"
                  />
                )}
                <span>{entry.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Gallery Grid */}
      {error ? (
        <div className="rounded-2xl border border-[#ECECEF] p-12 text-center">
          <p className="text-sm text-[#141416] font-medium">{copy.errorFetch}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 px-4 py-2 rounded-xl bg-[#141416] text-white text-xs font-medium hover:bg-black cursor-pointer"
          >
            {copy.retry}
          </button>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#ECECEF] p-3.5 animate-pulse"
            >
              <div className="aspect-square rounded-xl bg-[#F5F5F7] mb-3" />
              <div className="h-3 w-12 bg-[#F5F5F7] rounded mb-1.5" />
              <div className="h-4 w-3/4 bg-[#EBEBEF] rounded" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-[#ECECEF] p-14 text-center">
          <p className="text-sm text-[#686870]">{copy.emptyCatalog}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {items.map((item) => (
            <GalleryCard key={item.id} item={item} onSelect={onSelect} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2 border-t border-[#ECECEF]">
          <button
            type="button"
            disabled={page <= 0 || loading}
            onClick={() => onPageChange(page - 1)}
            className="px-3.5 py-2 rounded-xl border border-[#E4E4E8] text-xs font-medium text-[#141416] hover:bg-[#F5F5F7] disabled:opacity-35 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{copy.prevPage}</span>
          </button>

          <span className="text-xs text-[#686870] tabular-nums">
            {copy.pageLabel} {page + 1} / {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages - 1 || loading}
            onClick={() => onPageChange(page + 1)}
            className="px-3.5 py-2 rounded-xl border border-[#E4E4E8] text-xs font-medium text-[#141416] hover:bg-[#F5F5F7] disabled:opacity-35 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>{copy.nextPage}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
