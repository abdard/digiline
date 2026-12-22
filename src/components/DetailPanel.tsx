import { useState } from "react";
import {
  ArrowLeft,
  Check,
  Loader2,
  Plus,
  Shield,
  Sparkles,
  Swords,
} from "lucide-react";
import type { DigimonDetail } from "../lib/digiApi";
import {
  formatDualLevel,
  getAttributeMatchup,
  getAttributeStyle,
} from "../lib/digimonMeta";
import type { UiCopy } from "../lib/i18n";
import { EvolutionNavigator, type TrailNode } from "./EvolutionNavigator";

interface DetailPanelProps {
  copy: UiCopy;
  detail: DigimonDetail | null;
  loading: boolean;
  error: string;
  onRetry: () => void;
  onBackMobile: () => void;
  inDeck: boolean;
  deckFull: boolean;
  onToggleDeck: (detail: DigimonDetail) => void;
  trail: TrailNode[];
  onNavigateEvolution: (id: number) => void;
  onJumpTrail: (index: number) => void;
  onClearTrail: () => void;
}

const SKILLS_PREVIEW_COUNT = 5;

export function DetailPanel({
  copy,
  detail,
  loading,
  error,
  onRetry,
  onBackMobile,
  inDeck,
  deckFull,
  onToggleDeck,
  trail,
  onNavigateEvolution,
  onJumpTrail,
  onClearTrail,
}: DetailPanelProps) {
  const [showAllSkills, setShowAllSkills] = useState(false);

  if (loading) {
    return (
      <div className="rounded-3xl bg-white border border-slate-200/90 p-12 flex flex-col items-center justify-center gap-3 min-h-[420px]">
        <Loader2 className="w-6 h-6 animate-spin text-sky-600" />
        <p className="text-xs font-mono text-slate-500">{copy.loadingDetail}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl bg-white border border-rose-200 p-10 text-center min-h-[320px] flex flex-col items-center justify-center">
        <p className="text-sm font-medium text-rose-700">{copy.errorFetch}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 px-4 py-2 rounded-xl bg-[#11151C] text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
        >
          {copy.retry}
        </button>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="rounded-3xl bg-white border border-slate-200/90 p-12 text-center min-h-[420px] flex flex-col items-center justify-center">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mb-3">
          <Shield className="w-5 h-5" />
        </div>
        <h2 className="text-base font-bold text-slate-900">
          {copy.selectPromptTitle}
        </h2>
        <p className="mt-1.5 text-sm text-slate-500 max-w-sm leading-relaxed">
          {copy.selectPromptDesc}
        </p>
      </div>
    );
  }

  const primaryAttr = detail.attributes[0] ?? "Unknown";
  const attrStyle = getAttributeStyle(primaryAttr);
  const matchup = getAttributeMatchup(primaryAttr);
  const visibleSkills = showAllSkills
    ? detail.skills
    : detail.skills.slice(0, SKILLS_PREVIEW_COUNT);

  return (
    <article className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_6px_24px_rgba(15,23,42,0.04)] overflow-hidden">
      {/* Attribute Accent Strip */}
      <div className={`h-1.5 w-full ${attrStyle.accentBarClass}`} />

      <div className="p-5 sm:p-6 space-y-6">
        {/* Mobile Back Button */}
        <button
          type="button"
          onClick={onBackMobile}
          className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{copy.backToCatalog}</span>
        </button>

        {/* Top Profile Header */}
        <div className="flex flex-col sm:flex-row gap-5 items-start">
          <div className="w-full sm:w-44 aspect-square rounded-2xl bg-slate-50 border border-slate-200/80 p-3 flex items-center justify-center shrink-0">
            {detail.image && (
              <img
                src={detail.image}
                alt={detail.name}
                className="w-full h-full object-contain"
              />
            )}
          </div>

          <div className="flex-1 min-w-0 space-y-3 w-full">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-slate-400">
                    #{String(detail.id).padStart(4, "0")}
                  </span>
                  {detail.releaseDate && (
                    <span className="font-mono text-[11px] text-slate-400">
                      · {copy.releaseYear} {detail.releaseDate}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-slate-950 mt-0.5 break-words">
                  {detail.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onToggleDeck(detail)}
                disabled={!inDeck && deckFull}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  inDeck
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                    : "bg-[#11151C] text-white hover:bg-slate-800"
                }`}
              >
                {inDeck ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{copy.removeFromDeck}</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    <span>{deckFull ? copy.deckFull : copy.addToDeck}</span>
                  </>
                )}
              </button>
            </div>

            {/* Dual-label Levels, Attributes, Types, X-Antibody */}
            <div className="flex flex-wrap gap-1.5">
              {detail.levels.map((lvl) => (
                <span
                  key={lvl}
                  className="px-2.5 py-1 rounded-lg bg-[#11151C] text-white text-xs font-semibold"
                >
                  {formatDualLevel(lvl)}
                </span>
              ))}

              {detail.attributes.map((attr) => {
                const st = getAttributeStyle(attr);
                return (
                  <span
                    key={attr}
                    className={`px-2.5 py-1 rounded-lg border text-xs font-semibold ${st.badgeClass}`}
                  >
                    {attr}
                  </span>
                );
              })}

              {detail.types.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                >
                  {t}
                </span>
              ))}

              {detail.xAntibody && (
                <span className="px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  X-Antibody
                </span>
              )}
            </div>

            {/* Attribute Triangle Strip */}
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-xs">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                {copy.attributeTriangleTitle}
              </p>
              {matchup.strongAgainst && matchup.weakAgainst ? (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="text-emerald-700 font-semibold">
                    ▲ {copy.strongAgainst}: {matchup.strongAgainst}
                  </span>
                  <span className="text-rose-700 font-semibold">
                    ▼ {copy.weakAgainst}: {matchup.weakAgainst}
                  </span>
                </div>
              ) : (
                <p className="text-slate-500">{copy.neutralMatchup}</p>
              )}
            </div>
          </div>
        </div>

        {/* Fields */}
        {detail.fields.length > 0 && (
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2">
              {copy.fieldsTitle}
            </h3>
            <div className="flex flex-wrap gap-2">
              {detail.fields.map((f) => (
                <div
                  key={`${f.id}-${f.field}`}
                  className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-700"
                >
                  {f.image && (
                    <img
                      src={f.image}
                      alt={f.field}
                      className="w-4 h-4 object-contain"
                    />
                  )}
                  <span>{f.field}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Digivolution Navigator */}
        <EvolutionNavigator
          key={detail.id}
          copy={copy}
          currentId={detail.id}
          priorEvolutions={detail.priorEvolutions}
          nextEvolutions={detail.nextEvolutions}
          trail={trail}
          onNavigateEvolution={onNavigateEvolution}
          onJumpTrail={onJumpTrail}
          onClearTrail={onClearTrail}
        />

        {/* Lore */}
        <div>
          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2">
            {copy.loreTitle}
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed max-w-[72ch]">
            {detail.description || copy.noLore}
          </p>
        </div>

        {/* Skills */}
        {detail.skills.length > 0 && (
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5" />
                {copy.skillsTitle} ({detail.skills.length})
              </h3>
              {detail.skills.length > SKILLS_PREVIEW_COUNT && (
                <button
                  type="button"
                  onClick={() => setShowAllSkills((prev) => !prev)}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                >
                  {showAllSkills ? copy.showLessSkills : copy.showAllSkills}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {visibleSkills.map((sk) => (
                <div
                  key={`${sk.id}-${sk.skill}`}
                  className="rounded-xl bg-slate-50/80 border border-slate-200/80 p-3"
                >
                  <p className="text-xs font-bold text-slate-900">
                    {sk.skill}
                    {sk.translation && (
                      <span className="font-normal text-slate-400 ml-1.5">
                        ({sk.translation})
                      </span>
                    )}
                  </p>
                  {sk.description && (
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {sk.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
