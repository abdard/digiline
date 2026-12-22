const API_BASE = "https://digi-api.com/api/v1";

export interface DigimonListItem {
  id: number;
  name: string;
  image: string;
}

export interface DigimonListResponse {
  items: DigimonListItem[];
  currentPage: number;
  totalPages: number;
  totalElements: number;
}

export interface DigimonEvolutionNode {
  id: number;
  digimon: string;
  condition: string;
  image: string;
}

export interface DigimonField {
  id: number;
  field: string;
  image: string;
}

export interface FieldDetail {
  id: number;
  name: string;
  description: string;
  image: string;
}

export interface DigimonSkill {
  id: number;
  skill: string;
  translation: string;
  description: string;
}

export interface DigimonDetail {
  id: number;
  name: string;
  xAntibody: boolean;
  releaseDate: string;
  image: string;
  levels: string[];
  types: string[];
  attributes: string[];
  fields: DigimonField[];
  description: string;
  skills: DigimonSkill[];
  priorEvolutions: DigimonEvolutionNode[];
  nextEvolutions: DigimonEvolutionNode[];
}

export interface CatalogQuery {
  name?: string;
  level?: string;
  attribute?: string;
  xAntibody?: boolean;
  page?: number;
  pageSize?: number;
}

interface RawListResponse {
  content?: Array<{ id: number; name: string; image: string }>;
  pageable?: {
    currentPage?: number;
    totalPages?: number;
    totalElements?: number;
  };
}

interface RawDetailResponse {
  id: number;
  name: string;
  xAntibody?: boolean;
  releaseDate?: string;
  images?: Array<{ href?: string }>;
  levels?: Array<{ level?: string }>;
  types?: Array<{ type?: string }>;
  attributes?: Array<{ attribute?: string }>;
  fields?: Array<{ id?: number; field?: string; image?: string }>;
  descriptions?: Array<{ language?: string; description?: string }>;
  skills?: Array<{
    id?: number;
    skill?: string;
    translation?: string;
    description?: string;
  }>;
  priorEvolutions?: Array<{
    id?: number | null;
    digimon?: string;
    condition?: string;
    image?: string;
  }>;
  nextEvolutions?: Array<{
    id?: number | null;
    digimon?: string;
    condition?: string;
    image?: string;
  }>;
}

const detailCache = new Map<number, DigimonDetail>();
const fieldCache = new Map<string, FieldDetail>();

function pickDescription(
  descriptions?: Array<{ language?: string; description?: string }>
): string {
  if (!descriptions || descriptions.length === 0) return "";
  const en = descriptions.find(
    (d) => d.language === "en_us" && d.description?.trim()
  );
  if (en?.description) return en.description.trim();
  const any = descriptions.find((d) => d.description?.trim());
  return any?.description?.trim() ?? "";
}

function normalizeEvolutions(
  raw?: Array<{
    id?: number | null;
    digimon?: string;
    condition?: string;
    image?: string;
  }>
): DigimonEvolutionNode[] {
  if (!raw) return [];
  const seen = new Set<string>();
  const list: DigimonEvolutionNode[] = [];

  for (const item of raw) {
    if (!item.id || !item.digimon) continue;
    const key = `${item.id}-${item.condition ?? ""}`;
    if (seen.has(key)) continue;
    seen.add(key);
    list.push({
      id: item.id,
      digimon: item.digimon,
      condition: item.condition?.trim() ?? "",
      image: item.image ?? "",
    });
  }
  return list;
}

export async function fetchDigimonList(
  query: CatalogQuery,
  signal?: AbortSignal
): Promise<DigimonListResponse> {
  const params = new URLSearchParams();
  params.set("page", String(query.page ?? 0));
  params.set("pageSize", String(query.pageSize ?? 20));

  if (query.name?.trim()) params.set("name", query.name.trim());
  if (query.level) params.set("level", query.level);
  if (query.attribute) params.set("attribute", query.attribute);
  if (query.xAntibody) params.set("xAntibody", "true");

  const res = await fetch(`${API_BASE}/digimon?${params.toString()}`, {
    signal,
  });
  if (!res.ok) throw new Error(`Digi-API error: ${res.status}`);

  const json = (await res.json()) as RawListResponse;
  return {
    items: json.content ?? [],
    currentPage: json.pageable?.currentPage ?? 0,
    totalPages: Math.max(1, json.pageable?.totalPages ?? 1),
    totalElements: json.pageable?.totalElements ?? (json.content?.length ?? 0),
  };
}

export async function fetchDigimonDetail(
  id: number,
  signal?: AbortSignal
): Promise<DigimonDetail> {
  const cached = detailCache.get(id);
  if (cached) return cached;

  const res = await fetch(`${API_BASE}/digimon/${id}`, { signal });
  if (!res.ok) throw new Error(`Digi-API detail error: ${res.status}`);

  const raw = (await res.json()) as RawDetailResponse;
  const detail: DigimonDetail = {
    id: raw.id,
    name: raw.name,
    xAntibody: Boolean(raw.xAntibody),
    releaseDate: raw.releaseDate ?? "",
    image: raw.images?.[0]?.href ?? "",
    levels: (raw.levels ?? [])
      .map((l) => l.level)
      .filter((v): v is string => Boolean(v)),
    types: (raw.types ?? [])
      .map((t) => t.type)
      .filter((v): v is string => Boolean(v)),
    attributes: (raw.attributes ?? [])
      .map((a) => a.attribute)
      .filter((v): v is string => Boolean(v)),
    fields: (raw.fields ?? [])
      .filter((f): f is { id: number; field: string; image: string } =>
        Boolean(f.field)
      )
      .map((f, idx) => ({
        id: f.id ?? idx,
        field: f.field,
        image: f.image ?? "",
      })),
    description: pickDescription(raw.descriptions),
    skills: (raw.skills ?? [])
      .filter((s) => Boolean(s.skill))
      .map((s, idx) => ({
        id: s.id ?? idx,
        skill: s.skill ?? "",
        translation: s.translation ?? "",
        description: s.description ?? "",
      })),
    priorEvolutions: normalizeEvolutions(raw.priorEvolutions),
    nextEvolutions: normalizeEvolutions(raw.nextEvolutions),
  };

  detailCache.set(id, detail);
  return detail;
}

export async function fetchFieldDetail(
  fieldName: string,
  signal?: AbortSignal
): Promise<FieldDetail | null> {
  const key = fieldName.trim().toLowerCase();
  const cached = fieldCache.get(key);
  if (cached) return cached;

  try {
    const res = await fetch(
      `${API_BASE}/field/${encodeURIComponent(fieldName.trim())}`,
      { signal }
    );
    if (!res.ok) return null;
    const raw = (await res.json()) as {
      id?: number;
      name?: string;
      description?: string;
      href?: string;
    };
    if (!raw.name) return null;
    const info: FieldDetail = {
      id: raw.id ?? 0,
      name: raw.name,
      description: raw.description ?? "",
      image: raw.href ?? "",
    };
    fieldCache.set(key, info);
    return info;
  } catch {
    return null;
  }
}

export function getRandomDigimonId(): number {
  return Math.floor(Math.random() * 1422) + 1;
}
