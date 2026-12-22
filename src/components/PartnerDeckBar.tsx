import { CheckCircle2, ShieldAlert, Trash2, X } from "lucide-react";
import {
  analyzePartnerDeck,
  getAttributeStyle,
  type PartnerDeckEntry,
} from "../lib/digimonMeta";
import type { UiCopy } from "../lib/i18n";

interface PartnerDeckBarProps {
  copy: UiCopy;
  deck: PartnerDeckEntry[];
  onSelect: (id: number) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

export function PartnerDeckBar({
  copy,
  deck,
  onSelect,
  onRemove,
  onClear,
}: PartnerDeckBarProps) {
  const coverage = analyzePartnerDeck(deck);

  return (
    <section className="rounded-2xl bg-[#11151C] text-white p-4 shadow-[0_6px_20px_rgba(15,23,42,0.12)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
            {copy.partnerDeckTitle} ({deck.length}/3)
          </span>

          {deck.length > 0 && (
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${
                coverage.isBalanced
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-amber-500/15 text-amber-300"
              }`}
            >
              {coverage.isBalanced ? (
                <>
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{copy.deckBalanced}</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-3 h-3" />
                  <span>
                    {copy.deckMissingPrefix} {coverage.missingCore.join(", ")}
                  </span>
                </>
              )}
            </span>
          )}
        </div>

        {deck.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-[11px] text-slate-400 hover:text-rose-400 inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            <span>{copy.clearDeck}</span>
          </button>
        )}
      </div>

      {deck.length === 0 ? (
        <p className="text-xs text-slate-400">{copy.deckEmptyHint}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {deck.map((entry) => {
            const style = getAttributeStyle(entry.attribute);
            return (
              <div
                key={entry.id}
                className="flex items-center gap-2.5 p-2 rounded-xl bg-white/6 border border-white/10"
              >
                <button
                  type="button"
                  onClick={() => onSelect(entry.id)}
                  className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center">
                    {entry.image && (
                      <img
                        src={entry.image}
                        alt={entry.name}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">
                      {entry.name}
                    </p>
                    <p className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full inline-block"
                        style={{ backgroundColor: style.dotHex }}
                      />
                      <span>{entry.attribute}</span>
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onRemove(entry.id)}
                  aria-label={`Remove ${entry.name}`}
                  className="w-6 h-6 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
