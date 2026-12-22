import { useEffect, useState } from "react";
import { Loader2, Search, X } from "lucide-react";
import {
  fetchDigimonDetail,
  fetchDigimonList,
  type DigimonDetail,
  type DigimonListItem,
} from "../lib/digiApi";
import {
  compareAttributes,
  formatDualLevel,
  getAttributeStyle,
} from "../lib/digimonMeta";
import type { UiCopy } from "../lib/i18n";

interface CompareModalProps {
  open: boolean;
  onClose: () => void;
  copy: UiCopy;
  primary: DigimonDetail | null;
}

export function CompareModal({
  open,
  onClose,
  copy,
  primary,
}: CompareModalProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<DigimonListItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [secondary, setSecondary] = useState<DigimonDetail | null>(null);
  const [loadingSecond, setLoadingSecond] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSuggestions([]);
      setSecondary(null);
    }
  }, [open]);

  useEffect(() => {
    const clean = query.trim();
    if (!open || clean.length < 2) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => {
      setSearching(true);
      fetchDigimonList({ name: clean, pageSize: 6 }, controller.signal)
        .then((res) => setSuggestions(res.items))
        .catch(() => {})
        .finally(() => {
          if (!controller.signal.aborted) setSearching(false);
        });
    }, 280);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, open]);

  if (!open || !primary) return null;

  async function pickSecond(id: number) {
    setLoadingSecond(true);
    setSuggestions([]);
    try {
      const data = await fetchDigimonDetail(id);
      setSecondary(data);
      setQuery(data.name);
    } finally {
      setLoadingSecond(false);
    }
  }

  const attrA = primary.attributes[0] ?? "Unknown";
  const attrB = secondary?.attributes[0] ?? "Unknown";
  const winner = secondary ? compareAttributes(attrA, attrB) : "neutral";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/30 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white border border-[#ECECEF] p-5 sm:p-6 shadow-xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#141416]">
            {copy.compareTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#686870] hover:bg-[#F5F5F7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search second Digimon */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#8E8E95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.compareSearchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-[#F5F5F7] text-[#141416] placeholder:text-[#8E8E95] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0066CC]/30"
          />
          {searching && (
            <Loader2 className="w-4 h-4 animate-spin text-[#8E8E95] absolute right-3.5 top-1/2 -translate-y-1/2" />
          )}

          {suggestions.length > 0 && (
            <div className="mt-1.5 rounded-xl border border-[#ECECEF] bg-white shadow-lg divide-y divide-[#F5F5F7] overflow-hidden">
              {suggestions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => pickSecond(item.id)}
                  className="w-full flex items-center gap-3 px-3 py-2 hover:bg-[#F5F5F7] text-left cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-8 h-8 object-contain"
                  />
                  <span className="text-sm font-medium text-[#141416]">
                    {item.name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Comparison Grid */}
        {loadingSecond ? (
          <div className="py-12 flex justify-center">
            <Loader2 className="w-5 h-5 animate-spin text-[#0066CC]" />
          </div>
        ) : !secondary ? (
          <p className="text-sm text-[#686870] py-8 text-center">
            {copy.comparePickHint}
          </p>
        ) : (
          <div className="space-y-4">
            {/* Matchup Verdict */}
            <div className="rounded-xl bg-[#F5F5F7] px-4 py-2.5 text-xs font-semibold text-center text-[#141416]">
              {winner === "A" && (
                <span className="text-emerald-700">
                  {primary.name} ({attrA}) — {copy.compareAdvantage} vs{" "}
                  {secondary.name} ({attrB})
                </span>
              )}
              {winner === "B" && (
                <span className="text-emerald-700">
                  {secondary.name} ({attrB}) — {copy.compareAdvantage} vs{" "}
                  {primary.name} ({attrA})
                </span>
              )}
              {winner === "neutral" && (
                <span className="text-[#686870]">{copy.compareNeutral}</span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[primary, secondary].map((d) => {
                const attr = d.attributes[0] ?? "Unknown";
                const style = getAttributeStyle(attr);
                return (
                  <div
                    key={d.id}
                    className="rounded-2xl border border-[#ECECEF] p-4 space-y-3"
                  >
                    <div className="aspect-square max-h-36 mx-auto flex items-center justify-center">
                      {d.image && (
                        <img
                          src={d.image}
                          alt={d.name}
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-[#8E8E95] tabular-nums">
                        #{String(d.id).padStart(4, "0")}
                      </p>
                      <h3 className="text-base font-bold text-[#141416] truncate">
                        {d.name}
                      </h3>
                    </div>
                    <dl className="space-y-2 text-xs border-t border-[#ECECEF] pt-3">
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#8E8E95]">Level</dt>
                        <dd className="font-semibold text-[#141416] text-right">
                          {d.levels[0] ? formatDualLevel(d.levels[0]) : "-"}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2 items-center">
                        <dt className="text-[#8E8E95]">Attribute</dt>
                        <dd>
                          <span
                            className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${style.badgeClass}`}
                          >
                            {attr}
                          </span>
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#8E8E95]">Type</dt>
                        <dd className="font-medium text-[#141416] text-right truncate">
                          {d.types[0] ?? "-"}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#8E8E95]">{copy.skillsTitle}</dt>
                        <dd className="font-semibold text-[#141416] tabular-nums">
                          {d.skills.length}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#8E8E95]">{copy.nextEvolutions}</dt>
                        <dd className="font-semibold text-[#141416] tabular-nums">
                          {d.nextEvolutions.length}
                        </dd>
                      </div>
                    </dl>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
