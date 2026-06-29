import { Generation } from "./types";

const STORAGE_KEY = "aihooklab_generations";
const MAX_ENTRIES = 100;

function read(): Generation[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Generation[];
  } catch {
    return [];
  }
}

function write(generations: Generation[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(generations));
}

function enforceLimit(generations: Generation[]): Generation[] {
  if (generations.length <= MAX_ENTRIES) return generations;
  // Keep all starred, remove oldest unstarred
  const starred = generations.filter((g) => g.starred);
  const unstarred = generations.filter((g) => !g.starred);
  const toRemove = unstarred.length - (MAX_ENTRIES - starred.length);
  if (toRemove > 0) {
    // Remove oldest unstarred (they are at the end since we prepend new ones)
    const keptUnstarred = unstarred.slice(0, unstarred.length - toRemove);
    return [...starred, ...keptUnstarred].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
  return generations;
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

export function toggleStar(id: string): Generation[] {
  const current = read();
  const updated = current.map((g) =>
    g.id === id ? { ...g, starred: !g.starred } : g
  );
  write(updated);
  return updated;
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
