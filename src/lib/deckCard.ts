import {
  analyzePartnerDeck,
  formatDualLevel,
  getAttributeStyle,
  type PartnerDeckEntry,
} from "./digimonMeta";
import type { Locale } from "./i18n";

export async function downloadPartnerDeckPng(
  deck: PartnerDeckEntry[],
  locale: Locale
): Promise<void> {
  if (deck.length === 0) return;
  if ("fonts" in document) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const coverage = analyzePartnerDeck(deck);

  // Clean archival canvas
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, height);

  // Subtle frame
  ctx.strokeStyle = "#E6E6EA";
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  // Header
  ctx.fillStyle = "#141416";
  ctx.font = '700 48px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = "left";
  ctx.fillText("DigiLine — Partner Deck", 96, 150);

  ctx.fillStyle = "#686870";
  ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
  const statusText = coverage.isBalanced
    ? locale === "id"
      ? "Segitiga Vaccine / Virus / Data lengkap"
      : "Full Vaccine / Virus / Data coverage"
    : locale === "id"
      ? `Belum ada Attribute: ${coverage.missingCore.join(", ")}`
      : `Missing Attribute: ${coverage.missingCore.join(", ")}`;
  ctx.fillText(statusText, 96, 198);

  // Divider
  ctx.fillStyle = "#ECECEF";
  ctx.fillRect(96, 236, width - 192, 2);

  // Partner Rows (clean editorial list)
  let y = 310;
  for (let i = 0; i < deck.length; i++) {
    const entry = deck[i];
    const style = getAttributeStyle(entry.attribute);

    // Row card
    ctx.fillStyle = "#F7F7F8";
    ctx.beginPath();
    ctx.roundRect(96, y, width - 192, 180, 24);
    ctx.fill();

    // Attribute accent pill
    ctx.fillStyle = style.dotHex;
    ctx.beginPath();
    ctx.roundRect(128, y + 36, 12, 108, 6);
    ctx.fill();

    // Slot index
    ctx.fillStyle = "#8E8E95";
    ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`PARTNER 0${i + 1} · #${String(entry.id).padStart(4, "0")}`, 168, y + 66);

    // Name
    ctx.fillStyle = "#141416";
    ctx.font = '700 40px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(entry.name, 168, y + 116);

    // Level & Attribute
    ctx.fillStyle = "#52525B";
    ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    const meta = [
      entry.level ? formatDualLevel(entry.level) : "",
      entry.attribute,
    ]
      .filter(Boolean)
      .join(" · ");
    ctx.fillText(meta, 168, y + 154);

    y += 212;
  }

  // Footer
  ctx.fillStyle = "#8E8E95";
  ctx.font = '500 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("digiline · digi-api.com", 96, height - 96);

  const link = document.createElement("a");
  link.download = "digiline-partner-deck.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}
