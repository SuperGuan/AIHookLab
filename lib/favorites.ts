import { FavoriteHook, HookResult, Platform, ContentType } from "./types";

const STORAGE_KEY = "aihooklab2_favorites";

function read(): FavoriteHook[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as FavoriteHook[];
  } catch {
    return [];
  }
}

function write(favorites: FavoriteHook[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

export function getFavorites(): FavoriteHook[] {
  return read();
}

export function isFavorite(id: string): boolean {
  return read().some((f) => f.id === id);
}

export function toggleFavorite(
  hook: HookResult,
  meta: { topic: string; platform: Platform; contentType: ContentType; context?: string }
): FavoriteHook[] {
  const current = read();
  const exists = current.some((f) => f.id === hook.id);
  if (exists) {
    const updated = current.filter((f) => f.id !== hook.id);
    write(updated);
    return updated;
  }

  const fav: FavoriteHook = {
    ...hook,
    topic: meta.topic,
    platform: meta.platform,
    contentType: meta.contentType,
    context: meta.context,
    createdAt: new Date().toISOString(),
  };
  const updated = [fav, ...current];
  write(updated);
  return updated;
}

export function removeFavorite(id: string): FavoriteHook[] {
  const current = read();
  const updated = current.filter((f) => f.id !== id);
  write(updated);
  return updated;
}

export function clearFavorites(): FavoriteHook[] {
  write([]);
  return [];
}

