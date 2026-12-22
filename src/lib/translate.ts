const TRANSLATE_STORAGE_KEY = "digiline_id_tr_v1";
const MAX_CACHE_ENTRIES = 250;

const memoryCache = new Map<string, string>();
let storageLoaded = false;

function ensureCacheLoaded(): void {
  if (storageLoaded) return;
  storageLoaded = true;
  try {
    const raw = localStorage.getItem(TRANSLATE_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, string>;
    for (const [k, v] of Object.entries(parsed)) {
      memoryCache.set(k, v);
    }
  } catch {
    // ignore storage errors
  }
}

function persistCache(): void {
  try {
    const entries = Array.from(memoryCache.entries()).slice(-MAX_CACHE_ENTRIES);
    localStorage.setItem(
      TRANSLATE_STORAGE_KEY,
      JSON.stringify(Object.fromEntries(entries))
    );
  } catch {
    // ignore storage quota errors
  }
}

export function getCachedTranslation(text: string): string | undefined {
  ensureCacheLoaded();
  return memoryCache.get(text.trim());
}

export async function translateEnToId(
  text: string,
  signal?: AbortSignal
): Promise<string> {
  const clean = text.trim();
  if (!clean) return "";

  ensureCacheLoaded();
  const cached = memoryCache.get(clean);
  if (cached) return cached;

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=id&dt=t&q=${encodeURIComponent(
      clean
    )}`;
    const res = await fetch(url, { signal });
    if (!res.ok) return clean;

    const data = (await res.json()) as unknown[];
    const segments = Array.isArray(data[0]) ? data[0] : [];
    const translated = segments
      .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
      .join("")
      .trim();

    if (!translated) return clean;
    memoryCache.set(clean, translated);
    persistCache();
    return translated;
  } catch {
    return clean;
  }
}

/**
 * Translates a Digimon's lore and skill descriptions to Indonesian in a single
 * batched request while keeping all Skill names untouched.
 */
export async function translateDigimonTextsToId(
  description: string,
  skillDescriptions: string[],
  signal?: AbortSignal
): Promise<{ description: string; skillDescriptions: string[] }> {
  const cleanDesc = description.trim();
  const cleanSkills = skillDescriptions.map((s) => s.trim());

  const [trDesc, trSkills] = await Promise.all([
    cleanDesc ? translateEnToId(cleanDesc, signal) : Promise.resolve(""),
    translateBatch(cleanSkills, signal),
  ]);

  return {
    description: trDesc || cleanDesc,
    skillDescriptions: trSkills,
  };
}

async function translateBatch(
  texts: string[],
  signal?: AbortSignal
): Promise<string[]> {
  if (texts.length === 0) return [];
  ensureCacheLoaded();

  const result = [...texts];
  const pendingIndices: number[] = [];

  for (let i = 0; i < texts.length; i++) {
    const item = texts[i];
    if (!item) continue;
    const cached = memoryCache.get(item);
    if (cached) {
      result[i] = cached;
    } else {
      pendingIndices.push(i);
    }
  }

  if (pendingIndices.length === 0) return result;

  // Batch up to 8 skill descriptions per request separated by a rare delimiter
  const SEPARATOR = "\n|||\n";
  const chunk = pendingIndices.slice(0, 8);
  const joined = chunk.map((idx) => texts[idx]).join(SEPARATOR);

  const translatedJoined = await translateEnToId(joined, signal);
  const parts = translatedJoined.split(/\s*\|\|\|\s*/);

  if (parts.length === chunk.length) {
    chunk.forEach((origIdx, partIdx) => {
      const tr = parts[partIdx]?.trim() || texts[origIdx];
      result[origIdx] = tr;
      memoryCache.set(texts[origIdx], tr);
    });
    persistCache();
  } else {
    // Safe fallback: translate individually for top 5 if delimiter shifted
    await Promise.all(
      chunk.slice(0, 5).map(async (origIdx) => {
        result[origIdx] = await translateEnToId(texts[origIdx], signal);
      })
    );
  }

  return result;
}
