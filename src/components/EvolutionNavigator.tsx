import { useMemo, useState } from "react";
import { ArrowRight, GitBranch, Search, X } from "lucide-react";
import type { DigimonEvolutionNode } from "../lib/digiApi";
import type { UiCopy } from "../lib/i18n";

export interface TrailNode {
  id: number;
  name: string;
}

interface EvolutionNavigatorProps {
  copy: UiCopy;
  currentId: number;
  priorEvolutions: DigimonEvolutionNode[];
  nextEvolutions: DigimonEvolutionNode[];
  trail: TrailNode[];
  onNavigateEvolution: (id: number) => void;
  onJumpTrail: (index: number) => void;
  onClearTrail: () => void;
}

const COMPACT_LIMIT = 12;

export function EvolutionNavigator({
  copy,
  currentId,
  priorEvolutions,
  nextEvolutions,
  trail,
  onNavigateEvolution,
  onJumpTrail,
  onClearTrail,
}: EvolutionNavigatorProps) {
  const [tab, setTab] = useState<"next" | "prior">("next");
  const [filterText, setFilterText] = useState("");
  const [expanded, setExpanded] = useState(false);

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

  const visible = expanded ? filtered : filtered.slice(0, COMPACT_LIMIT);
  const hasMore = filtered.length > COMPACT_LIMIT;

  return (
    <div className="rounded-2xl bg-slate-50/90 border border-slate-200/90 p-4 space-y-3.5">
      {/* Breadcrumb Digivolution Trail */}
      {trail.length > 0 && (
        <div className="pb-3 border-b border-slate-200/80">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 text-sky-600" />
              {copy.evolutionTrailTitle}
            </span>
            {trail.length > 1 && (
              <button
                type="button"
                onClick={onClearTrail}
                className="text-[11px] text-slate-400 hover:text-slate-700 flex items-center gap-0.5 cursor-pointer"
              >
                <X className="w-3 h-3" />
                <span>{copy.clearTrail}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {trail.map((step, idx) => {
              const isCurrent = step.id === currentId && idx === trail.length - 1;
              return (
                <div key={`${step.id}-${idx}`} className="flex items-center gap-1.5">
                  {idx > 0 && <ArrowRight className="w-3 h-3 text-slate-400" />}
                  <button
                    type="button"
                    onClick={() => onJumpTrail(idx)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isCurrent
                        ? "bg-[#11151C] text-white"
                        : "bg-white border border-slate-200 text-slate-700 hover:border-slate-400"
                    }`}
                  >
                    {step.name}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Prior / Next Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => {
              setTab("prior");
              setExpanded(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              tab === "prior"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {copy.priorEvolutions}{" "}
            <span className="font-mono text-[11px] opacity-65">
              ({priorEvolutions.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTab("next");
              setExpanded(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              tab === "next"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {copy.nextEvolutions}{" "}
            <span className="font-mono text-[11px] opacity-65">
              ({nextEvolutions.length})
            </span>
          </button>
        </div>

        {activeList.length > 6 && (
          <div className="relative flex-1 min-w-[160px] max-w-[230px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder={copy.searchEvolutionPlaceholder}
              className="w-full pl-8 pr-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
          </div>
        )}
      </div>

      {/* Evolution Cards */}
      {visible.length === 0 ? (
        <p className="text-xs text-slate-400 py-4 text-center">
          {copy.noEvolutions}
        </p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {visible.map((node, idx) => (
              <button
                key={`${node.id}-${idx}`}
                type="button"
                onClick={() => {
                  setFilterText("");
                  setExpanded(false);
                  onNavigateEvolution(node.id);
                }}
                className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200/90 hover:border-sky-500 hover:bg-sky-50/30 transition-all text-left cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-50 p-1 shrink-0 flex items-center justify-center overflow-hidden">
                  {node.image && (
                    <img
                      src={node.image}
                      alt={node.digimon}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {node.digimon}
                  </p>
                  {node.condition && (
                    <p
                      title={node.condition}
                      className="text-[10px] text-slate-500 truncate mt-0.5"
                    >
                      {copy.conditionLabel}: {node.condition}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>

          {hasMore && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="w-full py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:text-slate-950 hover:border-slate-300 transition-colors cursor-pointer"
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
