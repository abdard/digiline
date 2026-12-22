import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
} from "lucide-react";
import type { DigimonListItem } from "../lib/digiApi";
import { ATTRIBUTE_OPTIONS, LEVEL_OPTIONS } from "../lib/digimonMeta";
import type { UiCopy } from "../lib/i18n";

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
  items: DigimonListItem[];
  totalElements: number;
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
  loading: boolean;
  error: string;
  onRetry: () => void;
  selectedId: number | null;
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
  items,
  totalElements,
  page,
  totalPages,
  onPageChange,
  loading,
  error,
  onRetry,
  selectedId,
  onSelect,
}: CatalogPanelProps) {
  const hasFilter = Boolean(searchInput.trim() || level || attribute || xAntibody);

  return (
    <section className="flex flex-col gap-4">
      {/* Filter Toolbar */}
      <div className="rounded-2xl bg-white border border-slate-200/90 p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-slate-100/80 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500/25 transition-all"
            />
          </div>

          <button
            type="button"
            onClick={onRandomClick}
            title={copy.randomDigimon}
            className="px-3 py-2 rounded-xl bg-[#11151C] text-white text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{copy.randomDigimon}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label={copy.allLevels}
            value={level}
            onChange={(e) => onLevelChange(e.target.value)}
            className="px-2.5 py-1.5 rounded-xl bg-slate-100/90 border border-slate-200/70 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/25 cursor-pointer"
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
            className="px-2.5 py-1.5 rounded-xl bg-slate-100/90 border border-slate-200/70 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/25 cursor-pointer"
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
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
              xAntibody
                ? "bg-sky-600 text-white border-sky-600"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>{copy.xAntibodyOnly}</span>
          </button>

          {hasFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{copy.resetFilter}</span>
            </button>
          )}

          <span className="ml-auto font-mono text-[11px] text-slate-400 tabular-nums">
            {totalElements.toLocaleString()} {copy.totalEntries}
          </span>
        </div>
      </div>

      {/* Catalog Grid */}
      {error ? (
        <div className="rounded-2xl bg-white border border-rose-200 p-8 text-center">
          <p className="text-sm font-medium text-rose-700">{copy.errorFetch}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 px-4 py-2 rounded-xl bg-[#11151C] text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
          >
            {copy.retry}
          </button>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white border border-slate-200/80 p-3 animate-pulse"
            >
              <div className="aspect-square rounded-xl bg-slate-100 mb-2.5" />
              <div className="h-3 w-10 bg-slate-100 rounded mb-1.5" />
              <div className="h-4 w-3/4 bg-slate-200 rounded" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200/90 p-10 text-center">
          <p className="text-sm text-slate-500">{copy.emptyCatalog}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {items.map((item) => {
            const active = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={`group text-left rounded-2xl border p-3 transition-all cursor-pointer ${
                  active
                    ? "bg-[#11151C] text-white border-[#11151C] shadow-md"
                    : "bg-white text-slate-900 border-slate-200/90 hover:border-slate-400 hover:-translate-y-0.5"
                }`}
              >
                <div
                  className={`aspect-square rounded-xl mb-2.5 flex items-center justify-center overflow-hidden p-2 ${
                    active ? "bg-white/95" : "bg-slate-50"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <p
                  className={`font-mono text-[10px] tabular-nums ${
                    active ? "text-slate-400" : "text-slate-400"
                  }`}
                >
                  #{String(item.id).padStart(4, "0")}
                </p>
                <p className="text-xs sm:text-[13px] font-bold truncate mt-0.5">
                  {item.name}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            disabled={page <= 0 || loading}
            onClick={() => onPageChange(page - 1)}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{copy.prevPage}</span>
          </button>

          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {copy.pageLabel} {page + 1} / {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages - 1 || loading}
            onClick={() => onPageChange(page + 1)}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>{copy.nextPage}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
