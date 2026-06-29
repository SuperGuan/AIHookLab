"use client";

import { useState } from "react";
import { FavoriteHook } from "@/lib/types";
import { CONTENT_TYPES, PLATFORMS, STYLE_COLORS, STYLE_LABELS } from "@/lib/constants";

interface FavoritesDrawerProps {
  open: boolean;
  onClose: () => void;
  favorites: FavoriteHook[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
}

function getPlatformLabel(value: string) {
  return PLATFORMS.find((p) => p.value === value)?.label ?? value;
}

function getContentTypeLabel(value: string) {
  return CONTENT_TYPES.find((c) => c.value === value)?.label ?? value;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function FavoritesDrawer({
  open,
  onClose,
  favorites,
  onRemove,
  onClearAll,
}: FavoritesDrawerProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!open) return null;

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-md animate-slide-in overflow-y-auto border-l border-dark-300 bg-dark">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-dark-300 bg-dark p-4">
          <h2 className="text-lg font-bold">收藏</h2>
          <div className="flex items-center gap-2">
            {favorites.length > 0 && (
              <button
                onClick={onClearAll}
                className="rounded-lg px-3 py-1.5 text-xs text-red-400 transition-colors hover:bg-red-500/10"
              >
                清空全部
              </button>
            )}
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-dark-200 hover:text-gray-200"
              aria-label="关闭"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-4">
          {favorites.length === 0 ? (
            <p className="py-12 text-center text-sm text-gray-500">
              还没有收藏
            </p>
          ) : (
            <div className="space-y-3">
              {favorites.map((f) => {
                const styleClass = STYLE_COLORS[f.styleTagId] ?? "bg-gray-500/20 text-gray-300";
                const styleLabel = STYLE_LABELS[f.styleTagId] ?? f.styleTagId;
                return (
                  <div
                    key={f.id}
                    className="rounded-xl border border-dark-300 bg-dark-100 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styleClass}`}>
                            {styleLabel}
                          </span>
                          <span className="rounded-full bg-dark-200 px-2.5 py-0.5 text-xs font-bold text-gray-300">
                            ★ {f.clickScore}/10
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-gray-100">
                          {f.text}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-gray-500">
                          💡 {f.rationale}
                        </p>
                        <p className="mt-2 text-xs text-gray-600">
                          {getPlatformLabel(f.platform)} · {getContentTypeLabel(f.contentType)} · {formatDate(f.createdAt)}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <button
                          onClick={() => handleCopy(f.id, f.text)}
                          className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-400 transition-colors hover:bg-dark-200 hover:text-gray-200"
                        >
                          {copiedId === f.id ? "已复制" : "复制"}
                        </button>
                        <button
                          onClick={() => onRemove(f.id)}
                          className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-red-500/10 hover:text-red-400"
                        >
                          移除
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

