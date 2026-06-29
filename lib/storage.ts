import { ContentType, Generation, HookResult, Platform, StyleTagId } from "./types";
import { LEGACY_STYLE_TO_ID, STYLE_TAGS } from "./constants";

const STORAGE_KEY = "aihooklab2_generations";
const LEGACY_STORAGE_KEY = "aihooklab_generations";
const MAX_ENTRIES = 100;

type LegacyHookResult = {
  id: string;
  hook: string;
  style: string;
  score: number;
  reason: string;
};

type LegacyGeneration = {
  id: string;
  topic: string;
  platform: Platform;
  contentType: ContentType;
  hooks: LegacyHookResult[];
  createdAt: string;
  starred?: boolean;
};

function normalizeHook(raw: any, index: number): HookResult {
  const allowed = new Set<StyleTagId>(STYLE_TAGS.map((t) => t.id));
  const candidate =
    (typeof raw?.styleTagId === "string" ? raw.styleTagId : undefined) ??
    (typeof raw?.style === "string" ? LEGACY_STYLE_TO_ID[raw.style] : undefined);
  const styleTagId: StyleTagId = allowed.has(candidate as StyleTagId)
    ? (candidate as StyleTagId)
    : "SUSPENSE";

  const rawScore =
    typeof raw?.clickScore === "number"
      ? raw.clickScore
      : typeof raw?.score === "number"
        ? raw.score
        : 5;
  const clickScore = Math.max(1, Math.min(10, Math.round(rawScore)));

  return {
    id: typeof raw?.id === "string" ? raw.id : `hook_${Date.now()}_${index}`,
    text: typeof raw?.text === "string" ? raw.text : typeof raw?.hook === "string" ? raw.hook : "",
    styleTagId,
    clickScore,
    rationale:
      typeof raw?.rationale === "string"
        ? raw.rationale
        : typeof raw?.reason === "string"
          ? raw.reason
          : "",
  };
}

function migrateLegacyGenerations(legacy: LegacyGeneration[]): Generation[] {
  return legacy.map((g) => ({
    id: g.id,
    topic: g.topic,
    platform: g.platform,
    contentType: g.contentType,
    hooks: Array.isArray(g.hooks) ? g.hooks.map((h, i) => normalizeHook(h, i)) : [],
    createdAt: g.createdAt,
  }));
}

function readRaw(key: string): any {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function read(): Generation[] {
  if (typeof window === "undefined") return [];
  const parsed = readRaw(STORAGE_KEY);
  if (Array.isArray(parsed)) {
    return parsed
      .filter((g) => g && typeof g === "object")
      .map((g) => ({
        id: String(g.id),
        topic: String(g.topic ?? ""),
        platform: g.platform as Platform,
        contentType: g.contentType as ContentType,
        context: typeof g.context === "string" ? g.context : undefined,
        hooks: Array.isArray(g.hooks)
          ? (g.hooks as any[]).map((h: any, i: number) => normalizeHook(h, i))
          : [],
        createdAt: String(g.createdAt),
      }));
  }

  const legacy = readRaw(LEGACY_STORAGE_KEY);
  if (Array.isArray(legacy)) {
    const migrated = migrateLegacyGenerations(legacy as LegacyGeneration[]);
    write(migrated);
    return migrated;
  }

  return [];
}

function write(generations: Generation[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(generations));
}

function enforceLimit(generations: Generation[]): Generation[] {
  if (generations.length <= MAX_ENTRIES) return generations;
  return generations.slice(0, MAX_ENTRIES);
}

export function getGenerations(): Generation[] {
  return read();
}

export function saveGeneration(gen: Generation): Generation[] {
  const current = read();
  const updated = [gen, ...current];
  const enforced = enforceLimit(updated);
  write(enforced);
  return enforced;
}

export function deleteGeneration(id: string): Generation[] {
  const current = read();
  const updated = current.filter((g) => g.id !== id);
  write(updated);
  return updated;
}

export function clearAll(): Generation[] {
  write([]);
  return [];
}
