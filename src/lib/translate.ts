const TRANSLATE_STORAGE_KEY = "digiline_id_tr_v1";
const MAX_CACHE_ENTRIES = 500;
const CHUNK_SIZE = 8;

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

async function fetchGoogleTranslate(
  text: string,
  signal?: AbortSignal
): Promise<string | null> {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=id&dt=t&q=${encodeURIComponent(
      text
    )}`;
    const res = await fetch(url, { signal });
    if (!res.ok) return null;

    const data = (await res.json()) as unknown[];
    const segments = Array.isArray(data[0]) ? data[0] : [];
    const translated = segments
      .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
      .join("")
      .trim();

    return translated || null;
  } catch {
    return null;
  }
}

async function fetchMyMemoryFallback(
  text: string,
  signal?: AbortSignal
): Promise<string | null> {
  // MyMemory GET supports up to ~500 chars cleanly
  if (text.length > 480) return null;
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=en|id`;
    const res = await fetch(url, { signal });
    if (!res.ok) return null;

    const json = (await res.json()) as {
      responseData?: { translatedText?: string };
      responseStatus?: number;
    };
    if (json.responseStatus !== 200) return null;
    const translated = json.responseData?.translatedText?.trim();
    return translated || null;
  } catch {
    return null;
  }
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

  const translated =
    (await fetchGoogleTranslate(clean, signal)) ??
    (await fetchMyMemoryFallback(clean, signal));

  if (!translated) return clean;

  memoryCache.set(clean, translated);
  persistCache();
  return translated;
}

export async function translateBatchToId(
  texts: string[],
  signal?: AbortSignal
): Promise<string[]> {
  if (texts.length === 0) return [];
  ensureCacheLoaded();

  const result = texts.map((t) => t.trim());
  const pendingIndices: number[] = [];

  for (let i = 0; i < result.length; i++) {
    const item = result[i];
    if (!item) continue;
    const cached = memoryCache.get(item);
    if (cached) {
      result[i] = cached;
    } else {
      pendingIndices.push(i);
    }
  }

  if (pendingIndices.length === 0) return result;

  const uniqueMap = new Map<string, number[]>();
  for (const idx of pendingIndices) {
    const original = result[idx];
    const bucket = uniqueMap.get(original);
    if (bucket) {
      bucket.push(idx);
    } else {
      uniqueMap.set(original, [idx]);
    }
  }

  const uniqueTexts = Array.from(uniqueMap.keys());
  const SEPARATOR = "\n|||\n";

  for (let start = 0; start < uniqueTexts.length; start += CHUNK_SIZE) {
    if (signal?.aborted) break;
    const chunk = uniqueTexts.slice(start, start + CHUNK_SIZE);
    const joined = chunk.join(SEPARATOR);
    const translatedJoined = await translateEnToId(joined, signal);
    const parts = translatedJoined.split(/\s*\|\|\|\s*/);

    if (parts.length === chunk.length) {
      chunk.forEach((origText, partIdx) => {
        const tr = parts[partIdx]?.trim() || origText;
        memoryCache.set(origText, tr);
        for (const targetIdx of uniqueMap.get(origText) ?? []) {
          result[targetIdx] = tr;
        }
      });
    } else {
      await Promise.all(
        chunk.map(async (origText) => {
          const tr = await translateEnToId(origText, signal);
          for (const targetIdx of uniqueMap.get(origText) ?? []) {
            result[targetIdx] = tr;
          }
        })
      );
    }
  }

  persistCache();
  return result;
}

export async function translateDigimonTextsToId(
  description: string,
  skillDescriptions: string[],
  signal?: AbortSignal
): Promise<{ description: string; skillDescriptions: string[] }> {
  const cleanDesc = description.trim();

  const [trDesc, trSkills] = await Promise.all([
    cleanDesc ? translateEnToId(cleanDesc, signal) : Promise.resolve(""),
    translateBatchToId(skillDescriptions, signal),
  ]);

  return {
    description: trDesc || cleanDesc,
    skillDescriptions: trSkills,
  };
}
