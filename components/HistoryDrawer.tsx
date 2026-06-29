"use client";

import { useState } from "react";
import { Generation } from "@/lib/types";
import { PLATFORMS, CONTENT_TYPES } from "@/lib/constants";

interface HistoryDrawerProps {
  open: boolean;
  onClose: () => void;
  generations: Generation[];
  onToggleStar: (id: string) => void;
  onDelete: (id: string) => void;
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

export default function HistoryDrawer({
  open,
  onClose,
  generations,
  onToggleStar,
  onDelete,
  onClearAll,
}: HistoryDrawerProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!open) return null;

  const sorted = [...generations].sort((a, b) => {
    if (a.starred !== b.starred) return a.starred ? -1 : 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-md animate-slide-in overflow-y-auto border-l border-dark-300 bg-dark">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-dark-300 bg-dark p-4">
          <h2 className="text-lg font-bold">历史记录</h2>
          <div className="flex items-center gap-2">
            {generations.length > 0 && (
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
          {sorted.length === 0 ? (
            <p className="py-12 text-center text-sm text-gray-500">
              还没有生成记录
            </p>
          ) : (
            <div className="space-y-3">
              {sorted.map((gen) => (
                <div
                  key={gen.id}
                  className="rounded-xl border border-dark-300 bg-dark-100 p-4"
                >
                  <div
                    className="flex cursor-pointer items-start justify-between"
                    onClick={() =>
                      setExpandedId(expandedId === gen.id ? null : gen.id)
                    }
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-200">
                        {gen.topic}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {getPlatformLabel(gen.platform)} · {getContentTypeLabel(gen.contentType)} · {formatDate(gen.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleStar(gen.id);
                        }}
                        className={`rounded-lg p-1.5 transition-colors ${gen.starred ? "text-yellow-400" : "text-gray-600 hover:text-yellow-400"}`}
                        aria-label={gen.starred ? "取消收藏" : "收藏"}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill={gen.starred ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(gen.id);
                        }}
                        className="rounded-lg p-1.5 text-gray-600 transition-colors hover:text-red-400"
                        aria-label="删除"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {expandedId === gen.id && (
                    <div className="mt-3 space-y-2 border-t border-dark-300 pt-3">
                      {gen.hooks.map((h) => (
                        <div
                          key={h.id}
                          className="flex items-start gap-2 rounded-lg bg-dark-200 p-2.5"
                        >
                          <span className="shrink-0 mt-0.5 rounded-full bg-accent/20 px-1.5 py-0.5 text-[10px] font-medium text-accent">
                            {h.style}
                          </span>
                          <p className="flex-1 text-xs leading-relaxed text-gray-300">
                            {h.hook}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
