import { useEffect, useMemo, useState } from "react";
import { Bookmark, Check, ChevronRight, Search } from "lucide-react";
import type { DigimonEvolutionNode } from "../lib/digiApi";
import type { Locale, UiCopy } from "../lib/i18n";
import { translateBatchToId } from "../lib/translate";

export interface TrailNode {
  id: number;
  name: string;
}

interface EvolutionNavigatorProps {
  locale: Locale;
  copy: UiCopy;
  currentId: number;
  priorEvolutions: DigimonEvolutionNode[];
  nextEvolutions: DigimonEvolutionNode[];
  trail: TrailNode[];
  onNavigateEvolution: (id: number) => void;
  onJumpTrail: (index: number) => void;
  onClearTrail: () => void;
  onSaveTrail: () => void;
}

const COMPACT_LIMIT = 12;

export function EvolutionNavigator({
  locale,
  copy,
  currentId,
  priorEvolutions,
  nextEvolutions,
  trail,
  onNavigateEvolution,
  onJumpTrail,
  onClearTrail,
  onSaveTrail,
}: EvolutionNavigatorProps) {
  const [tab, setTab] = useState<"next" | "prior">("next");
  const [filterText, setFilterText] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [conditionMap, setConditionMap] = useState<Map<string, string>>(
    () => new Map()
  );

  const activeList = tab === "next" ? nextEvolutions : priorEvolutions;

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return activeList;
    return activeList.filter(
      (node) =>
        node.digimon.toLowerCase().includes(q) ||
        node.condition.toLowerCase().includes(q)
    );
  }, [activeList, filterText]);

  const visible = useMemo(
    () => (expanded ? filtered : filtered.slice(0, COMPACT_LIMIT)),
    [expanded, filtered]
  );
  const hasMore = filtered.length > COMPACT_LIMIT;

  useEffect(() => {
    if (locale !== "id") return;
    const uniqueConditions = Array.from(
      new Set(visible.map((n) => n.condition).filter(Boolean))
    );
    if (uniqueConditions.length === 0) return;

    const controller = new AbortController();
    translateBatchToId(uniqueConditions, controller.signal).then((translated) => {
      if (controller.signal.aborted) return;
      setConditionMap((prev) => {
        const next = new Map(prev);
        uniqueConditions.forEach((orig, i) => {
          if (translated[i]) next.set(orig, translated[i]);
        });
        return next;
      });
    });

    return () => controller.abort();
  }, [locale, visible]);

  function handleSaveClick() {
    onSaveTrail();
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  }

  return (
    <div className="space-y-5">
      {/* Breadcrumb Trail with Save Line button */}
      {trail.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs pb-4 border-b border-[#ECECEF]">
          <span className="text-[#8E8E95] mr-1">{copy.evolutionTrailTitle}:</span>
          {trail.map((step, idx) => {
            const isCurrent = step.id === currentId && idx === trail.length - 1;
            return (
              <div key={`${step.id}-${idx}`} className="flex items-center gap-1">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#B4B4BC]" />}
                <button
                  type="button"
                  onClick={() => onJumpTrail(idx)}
                  className={`px-2 py-0.5 rounded-md font-medium transition-colors cursor-pointer ${
                    isCurrent
                      ? "bg-[#141416] text-white"
                      : "text-[#141416] hover:bg-[#F5F5F7]"
                  }`}
                >
                  {step.name}
                </button>
              </div>
            );
          })}

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveClick}
              className="px-2.5 py-1 rounded-lg bg-[#F5F5F7] hover:bg-[#EBEBEF] text-[#141416] font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              {justSaved ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{copy.trailSaved}</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{copy.saveTrail}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClearTrail}
              className="text-[#8E8E95] hover:text-[#141416] cursor-pointer"
            >
              {copy.clearTrail}
            </button>
          </div>
        </div>
      )}

      {/* Prior / Next Segmented Control + Branch Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-[#F5F5F7] p-1">
          <button
            type="button"
            onClick={() => {
              setTab("prior");
              setExpanded(false);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              tab === "prior"
                ? "bg-white text-[#141416] shadow-2xs"
                : "text-[#686870] hover:text-[#141416]"
            }`}
          >
            {copy.priorEvolutions} ({priorEvolutions.length})
          </button>

          <button
            type="button"
            onClick={() => {
              setTab("next");
              setExpanded(false);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              tab === "next"
                ? "bg-white text-[#141416] shadow-2xs"
                : "text-[#686870] hover:text-[#141416]"
            }`}
          >
            {copy.nextEvolutions} ({nextEvolutions.length})
          </button>
        </div>

        {activeList.length > 6 && (
          <div className="relative flex-1 min-w-[180px] max-w-[260px]">
            <Search className="w-3.5 h-3.5 text-[#8E8E95] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder={copy.searchEvolutionPlaceholder}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#F5F5F7] text-xs text-[#141416] placeholder:text-[#8E8E95] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0066CC]/25"
            />
          </div>
        )}
      </div>

      {/* Evolution Cards */}
      {visible.length === 0 ? (
        <p className="text-sm text-[#8E8E95] py-6">{copy.noEvolutions}</p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {visible.map((node, idx) => {
              const condText =
                locale === "id" && node.condition
                  ? conditionMap.get(node.condition) ?? node.condition
                  : node.condition;
              return (
                <button
                  key={`${node.id}-${idx}`}
                  type="button"
                  onClick={() => {
                    setFilterText("");
                    setExpanded(false);
                    onNavigateEvolution(node.id);
                  }}
                  className="flex items-center gap-3 p-2.5 rounded-xl border border-[#ECECEF] bg-white hover:border-[#141416] transition-colors text-left cursor-pointer"
                >
                  <div className="w-11 h-11 shrink-0 flex items-center justify-center overflow-hidden">
                    {node.image && (
                      <img
                        src={node.image}
                        alt={node.digimon}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#141416] truncate">
                      {node.digimon}
                    </p>
                    {condText && (
                      <p
                        title={condText}
                        className="text-[11px] text-[#8E8E95] truncate mt-0.5"
                      >
                        {condText}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {hasMore && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="px-4 py-2 rounded-xl border border-[#E4E4E8] text-xs font-semibold text-[#141416] hover:bg-[#F5F5F7] transition-colors cursor-pointer"
            >
              {expanded
                ? copy.showLessEvolutions
                : `${copy.showAllEvolutions} (${filtered.length})`}
            </button>
          )}
        </>
      )}
    </div>
  );
}
