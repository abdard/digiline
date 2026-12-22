import { CheckCircle2, Download, ShieldAlert, X } from "lucide-react";
import { downloadPartnerDeckPng } from "../lib/deckCard";
import {
  analyzePartnerDeck,
  getAttributeStyle,
  type PartnerDeckEntry,
} from "../lib/digimonMeta";
import type { Locale, UiCopy } from "../lib/i18n";

interface PartnerDeckModalProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  copy: UiCopy;
  deck: PartnerDeckEntry[];
  onSelect: (id: number) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

export function PartnerDeckBar({
  open,
  onClose,
  locale,
  copy,
  deck,
  onSelect,
  onRemove,
  onClear,
}: PartnerDeckModalProps) {
  if (!open) return null;
  const coverage = analyzePartnerDeck(deck);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/30 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white border border-[#ECECEF] p-5 sm:p-6 shadow-xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#141416]">
            {copy.partnerDeckTitle} ({deck.length}/3)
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
              onClick={() => downloadPartnerDeckPng(deck, locale)}
              className="px-3.5 py-2 rounded-xl bg-[#141416] text-white text-xs font-semibold hover:bg-black inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{copy.exportDeckPng}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
