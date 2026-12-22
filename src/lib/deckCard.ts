import {
  analyzePartnerDeck,
  formatDualLevel,
  getAttributeStyle,
  type PartnerDeckEntry,
} from "./digimonMeta";
import type { Locale } from "./i18n";

function loadCorsSafeImage(url: string): Promise<HTMLImageElement | null> {
  if (!url) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const timer = setTimeout(() => resolve(null), 5000);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
    // CORS-safe proxy so Digi-API artwork renders cleanly onto canvas without tainting
    img.src = `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=240&h=240&fit=contain&output=png`;
  });
}

export async function downloadPartnerDeckPng(
  deck: PartnerDeckEntry[],
  locale: Locale
): Promise<void> {
  if (deck.length === 0) return;
  if ("fonts" in document) {
    await document.fonts.ready;
  }

  const loadedImages = await Promise.all(
    deck.map((entry) => loadCorsSafeImage(entry.image))
  );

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

  ctx.strokeStyle = "#E6E6EA";
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  // Header
  ctx.fillStyle = "#141416";
  ctx.font = '700 48px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = "left";
  ctx.fillText("DigiLine — Partner Deck", 96, 148);

  ctx.fillStyle = coverage.isBalanced ? "#047857" : "#B45309";
  ctx.font = '600 25px "Plus Jakarta Sans", system-ui, sans-serif';
  const statusText = coverage.isBalanced
    ? locale === "id"
      ? "Segitiga Vaccine / Virus / Data lengkap"
      : "Full Vaccine / Virus / Data coverage"
    : locale === "id"
      ? `Belum ada Attribute: ${coverage.missingCore.join(", ")}`
      : `Missing Attribute: ${coverage.missingCore.join(", ")}`;
  ctx.fillText(statusText, 96, 194);

  ctx.fillStyle = "#ECECEF";
  ctx.fillRect(96, 232, width - 192, 2);

  // Partner Rows with real Digimon artwork
  let y = 286;
  for (let i = 0; i < deck.length; i++) {
    const entry = deck[i];
    const style = getAttributeStyle(entry.attribute);
    const img = loadedImages[i];

    ctx.fillStyle = "#F7F7F8";
    ctx.beginPath();
    ctx.roundRect(96, y, width - 192, 196, 24);
    ctx.fill();

    // Artwork container
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.roundRect(122, y + 22, 152, 152, 18);
    ctx.fill();

    if (img) {
      const pad = 12;
      const box = 152 - pad * 2;
      const ratio = Math.min(box / img.width, box / img.height);
      const dw = img.width * ratio;
      const dh = img.height * ratio;
      const dx = 122 + (152 - dw) / 2;
      const dy = y + 22 + (152 - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
    } else {
      ctx.fillStyle = style.dotHex;
      ctx.font = '700 44px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(entry.name.slice(0, 2).toUpperCase(), 198, y + 114);
      ctx.textAlign = "left";
    }

    // Text metadata
    const textX = 304;
    ctx.fillStyle = "#8E8E95";
    ctx.font = '600 21px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(
      `Partner 0${i + 1} / #${String(entry.id).padStart(4, "0")}`,
      textX,
      y + 66
    );

    ctx.fillStyle = "#141416";
    ctx.font = '700 38px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(entry.name, textX, y + 116);

    // Attribute dot + Level
    ctx.fillStyle = style.dotHex;
    ctx.beginPath();
    ctx.arc(textX + 8, y + 150, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#52525B";
    ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    const meta = [
      entry.attribute,
      entry.level ? formatDualLevel(entry.level) : "",
    ]
      .filter(Boolean)
      .join(" · ");
    ctx.fillText(meta, textX + 26, y + 158);

    y += 220;
  }

  // Footer
  ctx.fillStyle = "#8E8E95";
  ctx.font = '500 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("DigiLine · digi-api.com", 96, height - 92);

  const link = document.createElement("a");
  link.download = "digiline-partner-deck.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}
