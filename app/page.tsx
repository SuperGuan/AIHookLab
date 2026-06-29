"use client";

import { useState, useEffect, useCallback } from "react";
import { HookResult, Generation, Platform, ContentType, FavoriteHook } from "@/lib/types";
import { getGenerations, saveGeneration, deleteGeneration, clearAll } from "@/lib/storage";
import { getFavorites, toggleFavorite, removeFavorite, clearFavorites } from "@/lib/favorites";
import Header from "@/components/Header";
import InputPanel from "@/components/InputPanel";
import HookGrid from "@/components/HookGrid";
import HistoryDrawer from "@/components/HistoryDrawer";
import FavoritesDrawer from "@/components/FavoritesDrawer";

type AppError = { code: string; message: string; action?: string };

export default function Home() {
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [currentHooks, setCurrentHooks] = useState<HookResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<AppError | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [favorites, setFavorites] = useState<FavoriteHook[]>([]);
  const [currentMeta, setCurrentMeta] = useState<{
    topic: string;
    platform: Platform;
    contentType: ContentType;
    context?: string;
  } | null>(null);

  useEffect(() => {
    setGenerations(getGenerations());
    setFavorites(getFavorites());
  }, []);

  const handleGenerate = useCallback(
    async (params: { topic: string; platform: Platform; contentType: ContentType; context?: string }) => {
      setLoading(true);
      setError(null);
      setCurrentHooks([]);

      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(params),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data?.error ?? { code: "REQUEST_FAILED", message: "生成失败，请重试" });
          return;
        }

        const hooks: HookResult[] = data.items;
        setCurrentHooks(hooks);
        setCurrentMeta({
          topic: params.topic,
          platform: params.platform,
          contentType: params.contentType,
          context: params.context,
        });

        const gen: Generation = {
          id: `gen_${Date.now()}`,
          topic: params.topic,
          platform: params.platform,
          contentType: params.contentType,
          context: params.context,
          hooks,
          createdAt: new Date().toISOString(),
        };
        const updated = saveGeneration(gen);
        setGenerations(updated);
      } catch {
        setError({ code: "NETWORK_ERROR", message: "网络错误，请检查连接后重试" });
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleToggleFavorite = useCallback(
    (hook: HookResult) => {
      if (!currentMeta) return;
      const updated = toggleFavorite(hook, currentMeta);
      setFavorites(updated);
    },
    [currentMeta]
  );

  const handleDelete = useCallback((id: string) => {
    const updated = deleteGeneration(id);
    setGenerations(updated);
  }, []);

  const handleClearAll = useCallback(() => {
    const updated = clearAll();
    setGenerations(updated);
  }, []);

  return (
    <div className="min-h-screen">
      <Header onOpenHistory={() => setHistoryOpen(true)} onOpenFavorites={() => setFavoritesOpen(true)} />

      <main className="py-10">
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            AIHookLab2
          </h1>
          <p className="mx-auto max-w-md text-sm text-gray-500">
            输入主题与补充信息，选择平台和内容类型，一键生成10个不同风格的爆款开头
          </p>
        </div>

        <InputPanel onGenerate={handleGenerate} loading={loading} />

        {error && (
          <div className="mx-auto mt-6 max-w-2xl px-4">
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-300">
              <p className="mb-1 font-medium">生成失败</p>
              <p className="text-red-400/80">{error.message}</p>
              {error.action && (
                <p className="mt-2 text-xs leading-relaxed text-red-400/70">
                  {error.action}
                </p>
              )}
              <button
                onClick={() => setError(null)}
                className="mt-3 rounded-lg px-3 py-1.5 text-xs font-medium text-red-300 transition-colors hover:bg-red-500/20"
              >
                关闭
              </button>
            </div>
          </div>
        )}

        <div className="mt-10">
          <HookGrid
            hooks={currentHooks}
            favoriteIds={new Set(favorites.map((f) => f.id))}
            onToggleFavorite={handleToggleFavorite}
          />
        </div>
      </main>

      <HistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        generations={generations}
        onDelete={handleDelete}
        onClearAll={handleClearAll}
      />

      <FavoritesDrawer
        open={favoritesOpen}
        onClose={() => setFavoritesOpen(false)}
        favorites={favorites}
        onRemove={(id) => setFavorites(removeFavorite(id))}
        onClearAll={() => setFavorites(clearFavorites())}
      />
    </div>
  );
}
