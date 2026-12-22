import { useEffect, useState } from "react";
import { ArrowLeft, Check, Link2, Loader2, Plus, Scale, X } from "lucide-react";
import {
  fetchFieldDetail,
  type DigimonDetail,
  type FieldDetail,
} from "../lib/digiApi";
import {
  formatDualLevel,
  getAttributeMatchup,
  getAttributeStyle,
} from "../lib/digimonMeta";
import type { Locale, UiCopy } from "../lib/i18n";
import { translateDigimonTextsToId, translateEnToId } from "../lib/translate";
import { EvolutionNavigator, type TrailNode } from "./EvolutionNavigator";

interface DetailPanelProps {
  locale: Locale;
  copy: UiCopy;
  detail: DigimonDetail | null;
  loading: boolean;
  error: string;
  onRetry: () => void;
  onBack: () => void;
  inDeck: boolean;
  deckFull: boolean;
  onToggleDeck: (detail: DigimonDetail) => void;
  onOpenCompare: () => void;
  trail: TrailNode[];
  onNavigateEvolution: (id: number) => void;
  onJumpTrail: (index: number) => void;
  onClearTrail: () => void;
  onSaveTrail: () => void;
}

type DetailTab = "profile" | "evolution" | "skills";
const SKILLS_PREVIEW_COUNT = 8;

export function DetailPanel({
  locale,
  copy,
  detail,
  loading,
  error,
  onRetry,
  onBack,
  inDeck,
  deckFull,
  onToggleDeck,
  onOpenCompare,
  trail,
  onNavigateEvolution,
  onJumpTrail,
  onClearTrail,
  onSaveTrail,
}: DetailPanelProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>("profile");
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [translatedLore, setTranslatedLore] = useState<string>("");
  const [translatedSkills, setTranslatedSkills] = useState<string[]>([]);
  const [translating, setTranslating] = useState(false);

  // Interactive Field info popover
  const [activeField, setActiveField] = useState<FieldDetail | null>(null);
  const [fieldDescId, setFieldDescId] = useState<string>("");

  useEffect(() => {
    setShowAllSkills(false);
    setActiveField(null);
    setFieldDescId("");
  }, [detail?.id]);

  useEffect(() => {
    if (!detail || locale !== "id") {
      setTranslatedLore("");
      setTranslatedSkills([]);
      setTranslating(false);
      return;
    }

    const controller = new AbortController();
    setTranslating(true);

    translateDigimonTextsToId(
      detail.description,
      detail.skills.map((s) => s.description),
      controller.signal
    )
      .then((res) => {
        if (!controller.signal.aborted) {
          setTranslatedLore(res.description);
          setTranslatedSkills(res.skillDescriptions);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setTranslating(false);
      });

    return () => controller.abort();
  }, [detail, locale]);

  async function handleInspectField(fieldName: string) {
    if (activeField?.name.toLowerCase() === fieldName.toLowerCase()) {
      setActiveField(null);
      return;
    }
    const info = await fetchFieldDetail(fieldName);
    if (!info) return;
    setActiveField(info);
    setFieldDescId("");
    if (locale === "id" && info.description) {
      const tr = await translateEnToId(info.description);
      setFieldDescId(tr);
    }
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-5 h-5 animate-spin text-[#0066CC]" />
        <p className="text-sm text-[#686870]">{copy.loadingDetail}</p>
      </div>
    );
  }

  if (error || !detail) {
    return (
      <div className="py-20 text-center space-y-4">
        <p className="text-sm text-[#141416]">{copy.errorFetch}</p>
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 rounded-xl border border-[#E4E4E8] text-xs font-medium text-[#141416] cursor-pointer"
          >
            {copy.backToCatalog}
          </button>
          <button
            type="button"
            onClick={onRetry}
            className="px-4 py-2 rounded-xl bg-[#141416] text-white text-xs font-medium cursor-pointer"
          >
            {copy.retry}
          </button>
        </div>
      </div>
    );
  }

  const primaryAttr = detail.attributes[0] ?? "Unknown";
  const matchup = getAttributeMatchup(primaryAttr);
  const displayLore =
    locale === "id" && translatedLore ? translatedLore : detail.description;

  const visibleSkills = showAllSkills
    ? detail.skills
    : detail.skills.slice(0, SKILLS_PREVIEW_COUNT);

  return (
    <article className="space-y-8">
      {/* Top Back Navigation & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#686870] hover:text-[#141416] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.backToCatalog}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenCompare}
            className="px-3 py-2 rounded-xl border border-[#E4E4E8] bg-white text-xs font-semibold text-[#141416] hover:bg-[#F5F5F7] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{copy.compareButton}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="px-3 py-2 rounded-xl border border-[#E4E4E8] bg-white text-xs font-semibold text-[#141416] hover:bg-[#F5F5F7] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>{copy.linkCopied}</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5" />
                <span>{copy.copyLink}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleDeck(detail)}
            disabled={!inDeck && deckFull}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              inDeck
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                : "bg-[#141416] text-white hover:bg-black"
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
      </div>

      {/* Reference Book Hero: Clean Artwork + Structured Spec */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 flex items-center justify-center p-4">
          {detail.image && (
            <img
              src={detail.image}
              alt={detail.name}
              className="w-full max-w-[300px] aspect-square object-contain"
            />
          )}
        </div>

        <div className="md:col-span-7 space-y-5">
          <div>
            <p className="text-xs text-[#8E8E95] tabular-nums">
              #{String(detail.id).padStart(4, "0")}
              {detail.releaseDate ? ` / ${detail.releaseDate}` : ""}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141416] mt-1">
              {detail.name}
            </h1>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 border-t border-[#ECECEF] pt-4 text-sm">
            <div>
              <dt className="text-xs text-[#8E8E95] mb-1">Level</dt>
              <dd className="flex flex-wrap gap-1.5">
                {detail.levels.map((lvl) => (
                  <span
                    key={lvl}
                    className="px-2.5 py-0.5 rounded-md bg-[#F5F5F7] text-xs font-semibold text-[#141416]"
                  >
                    {formatDualLevel(lvl)}
                  </span>
                ))}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-[#8E8E95] mb-1">Attribute</dt>
              <dd className="flex flex-wrap gap-1.5">
                {detail.attributes.map((attr) => {
                  const st = getAttributeStyle(attr);
                  return (
                    <span
                      key={attr}
                      className={`px-2.5 py-0.5 rounded-md border text-xs font-semibold ${st.badgeClass}`}
                    >
                      {attr}
                    </span>
                  );
                })}
                {detail.xAntibody && (
                  <span className="px-2.5 py-0.5 rounded-md bg-[#0066CC] text-white text-xs font-semibold">
                    X-Antibody
                  </span>
                )}
              </dd>
            </div>

            {detail.types.length > 0 && (
              <div>
                <dt className="text-xs text-[#8E8E95] mb-1">Type</dt>
                <dd className="text-sm font-medium text-[#141416]">
                  {detail.types.join(", ")}
                </dd>
              </div>
            )}

            <div>
              <dt className="text-xs text-[#8E8E95] mb-1">
                {copy.attributeTriangleTitle}
              </dt>
              <dd className="text-xs font-medium text-[#141416]">
                {matchup.strongAgainst && matchup.weakAgainst ? (
                  <span>
                    {copy.strongAgainst}{" "}
                    <strong className="text-emerald-700">
                      {matchup.strongAgainst}
                    </strong>
                    , {copy.weakAgainst.toLowerCase()}{" "}
                    <strong className="text-rose-700">
                      {matchup.weakAgainst}
                    </strong>
                  </span>
                ) : (
                  <span className="text-[#686870]">{copy.neutralMatchup}</span>
                )}
              </dd>
            </div>

            {detail.fields.length > 0 && (
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#8E8E95] mb-1.5">
                  {copy.fieldsTitle}{" "}
                  <span className="text-[#B4B4BC]">({copy.fieldClickHint})</span>
                </dt>
                <dd className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {detail.fields.map((f) => {
                      const isSelected =
                        activeField?.name.toLowerCase() === f.field.toLowerCase();
                      return (
                        <button
                          key={`${f.id}-${f.field}`}
                          type="button"
                          onClick={() => handleInspectField(f.field)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-[#141416] text-white"
                              : "bg-[#F5F5F7] text-[#141416] hover:bg-[#EBEBEF]"
                          }`}
                        >
                          {f.image && (
                            <img
                              src={f.image}
                              alt={f.field}
                              className="w-4 h-4 object-contain"
                            />
                          )}
                          {f.field}
                        </button>
                      );
                    })}
                  </div>

                  {activeField && (
                    <div className="rounded-xl bg-[#F5F5F7] p-3 text-xs text-[#27272A] flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-[#141416]">
                          {activeField.name}
                        </p>
                        <p className="mt-0.5 text-[#52525B] leading-relaxed">
                          {locale === "id" && fieldDescId
                            ? fieldDescId
                            : activeField.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveField(null)}
                        aria-label="Close field info"
                        className="text-[#8E8E95] hover:text-[#141416] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {/* Clean Underline Tabs */}
      <div className="border-b border-[#ECECEF] flex gap-6 overflow-x-auto">
        {(
          [
            { id: "profile", label: copy.tabProfile },
            {
              id: "evolution",
              label: `${copy.tabEvolution} (${
                detail.priorEvolutions.length + detail.nextEvolutions.length
              })`,
            },
            {
              id: "skills",
              label: `${copy.tabSkills} (${detail.skills.length})`,
            },
          ] as const
        ).map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors shrink-0 cursor-pointer ${
                active
                  ? "border-[#141416] text-[#141416]"
                  : "border-transparent text-[#8E8E95] hover:text-[#141416]"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      <div>
        {activeTab === "profile" && (
          <div className="space-y-3 max-w-[68ch]">
            {locale === "id" && detail.description && (
              <p className="text-xs text-[#8E8E95]">
                {translating ? copy.translatingNote : copy.translatedBadge}
              </p>
            )}
            <p className="text-[15px] text-[#27272A] leading-[1.75]">
              {displayLore || copy.noLore}
            </p>
          </div>
        )}

        {activeTab === "evolution" && (
          <EvolutionNavigator
            key={detail.id}
            locale={locale}
            copy={copy}
            currentId={detail.id}
            priorEvolutions={detail.priorEvolutions}
            nextEvolutions={detail.nextEvolutions}
            trail={trail}
            onNavigateEvolution={onNavigateEvolution}
            onJumpTrail={onJumpTrail}
            onClearTrail={onClearTrail}
            onSaveTrail={onSaveTrail}
          />
        )}

        {activeTab === "skills" && (
          <div className="space-y-4">
            {locale === "id" && translating && (
              <p className="text-xs text-[#8E8E95]">{copy.translatingNote}</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {visibleSkills.map((sk, idx) => {
                const skillDesc =
                  locale === "id" && translatedSkills[idx]
                    ? translatedSkills[idx]
                    : sk.description;
                return (
                  <div
                    key={`${sk.id}-${sk.skill}`}
                    className="rounded-xl border border-[#ECECEF] p-4"
                  >
                    <p className="text-sm font-semibold text-[#141416]">
                      {sk.skill}
                      {sk.translation && (
                        <span className="font-normal text-[#8E8E95] ml-1.5 text-xs">
                          ({sk.translation})
                        </span>
                      )}
                    </p>
                    {skillDesc && (
                      <p className="mt-1.5 text-xs text-[#52525B] leading-relaxed">
                        {skillDesc}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {detail.skills.length > SKILLS_PREVIEW_COUNT && (
              <button
                type="button"
                onClick={() => setShowAllSkills((prev) => !prev)}
                className="px-4 py-2 rounded-xl border border-[#E4E4E8] text-xs font-semibold text-[#141416] hover:bg-[#F5F5F7] cursor-pointer"
              >
                {showAllSkills
                  ? copy.showLessSkills
                  : `${copy.showAllSkills} (${detail.skills.length})`}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
