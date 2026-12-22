import { useState } from "react";
import { CheckCircle2, Download, Loader2, ShieldAlert, Trash2, X } from "lucide-react";
import { downloadPartnerDeckPng } from "../lib/deckCard";
import {
  analyzePartnerDeck,
  getAttributeStyle,
  type PartnerDeckEntry,
  type SavedEvolutionLine,
} from "../lib/digimonMeta";
import type { Locale, UiCopy } from "../lib/i18n";

interface PartnerDeckModalProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  copy: UiCopy;
  deck: PartnerDeckEntry[];
  savedLines: SavedEvolutionLine[];
  onSelect: (id: number) => void;
  onOpenSavedLine: (line: SavedEvolutionLine) => void;
  onDeleteSavedLine: (id: string) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

export function PartnerDeckBar({
  open,
  onClose,
  locale,
  copy,
  deck,
  savedLines,
  onSelect,
  onOpenSavedLine,
  onDeleteSavedLine,
  onRemove,
  onClear,
}: PartnerDeckModalProps) {
  const [tab, setTab] = useState<"deck" | "lines">("deck");
  const [exporting, setExporting] = useState(false);

  if (!open) return null;
  const coverage = analyzePartnerDeck(deck);

  async function handleExport() {
    setExporting(true);
    try {
      await downloadPartnerDeckPng(deck, locale);
    } finally {
      setExporting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/30 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md max-h-[85dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white border border-[#ECECEF] p-5 sm:p-6 shadow-xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex rounded-xl bg-[#F5F5F7] p-1">
            <button
              type="button"
              onClick={() => setTab("deck")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                tab === "deck"
                  ? "bg-white text-[#141416] shadow-2xs"
                  : "text-[#686870] hover:text-[#141416]"
              }`}
            >
              {copy.partnerDeckTitle} ({deck.length}/3)
            </button>
            <button
              type="button"
              onClick={() => setTab("lines")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                tab === "lines"
                  ? "bg-white text-[#141416] shadow-2xs"
                  : "text-[#686870] hover:text-[#141416]"
              }`}
            >
              {copy.savedLinesTitle} ({savedLines.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#686870] hover:bg-[#F5F5F7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {tab === "deck" ? (
          <>
            {deck.length > 0 && (
              <div
                className={`rounded-xl px-3.5 py-2.5 text-xs font-medium flex items-center gap-2 ${
                  coverage.isBalanced
                    ? "bg-emerald-50 text-emerald-800"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {coverage.isBalanced ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{copy.deckBalanced}</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>
                      {copy.deckMissingPrefix} {coverage.missingCore.join(", ")}
                    </span>
                  </>
                )}
              </div>
            )}

            {deck.length === 0 ? (
              <p className="text-sm text-[#686870] py-6 text-center">
                {copy.deckEmptyHint}
              </p>
            ) : (
              <div className="space-y-2">
                {deck.map((entry) => {
                  const style = getAttributeStyle(entry.attribute);
                  return (
                    <div
                      key={entry.id}
                      className="flex items-center gap-3 p-2.5 rounded-xl border border-[#ECECEF]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onSelect(entry.id);
                          onClose();
                        }}
                        className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <img
                          src={entry.image}
                          alt={entry.name}
                          className="w-11 h-11 object-contain shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#141416] truncate">
                            {entry.name}
                          </p>
                          <p className="text-xs text-[#686870] flex items-center gap-1.5">
                            <span
                              className="w-2 h-2 rounded-full inline-block"
                              style={{ backgroundColor: style.dotHex }}
                            />
                            {entry.attribute}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemove(entry.id)}
                        aria-label={`Remove ${entry.name}`}
                        className="w-7 h-7 rounded-lg text-[#8E8E95] hover:text-[#141416] hover:bg-[#F5F5F7] flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {deck.length > 0 && (
              <div className="pt-3 border-t border-[#ECECEF] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onClear}
                  className="text-xs font-medium text-rose-600 hover:text-rose-800 cursor-pointer"
                >
                  {copy.clearDeck}
                </button>

                <button
                  type="button"
                  disabled={exporting}
                  onClick={handleExport}
                  className="px-3.5 py-2 rounded-xl bg-[#141416] text-white text-xs font-semibold hover:bg-black disabled:opacity-50 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {exporting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{copy.exportingPng}</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>{copy.exportDeckPng}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : savedLines.length === 0 ? (
          <p className="text-sm text-[#686870] py-6 text-center">
            {copy.noSavedLines}
          </p>
        ) : (
          <div className="space-y-2">
            {savedLines.map((line) => (
              <div
                key={line.id}
                className="flex items-center gap-2 p-3 rounded-xl border border-[#ECECEF] hover:border-[#141416] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => {
                    onOpenSavedLine(line);
                    onClose();
                  }}
                  className="flex-1 text-left text-xs font-semibold text-[#141416] leading-relaxed cursor-pointer"
                >
                  {line.steps.map((s) => s.name).join(" → ")}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteSavedLine(line.id)}
                  aria-label="Delete saved line"
                  className="w-7 h-7 rounded-lg text-[#8E8E95] hover:text-rose-600 hover:bg-[#F5F5F7] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
