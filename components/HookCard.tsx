"use client";

import { useState } from "react";
import { HookResult } from "@/lib/types";
import { STYLE_COLORS, STYLE_LABELS } from "@/lib/constants";

interface HookCardProps {
  hook: HookResult;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: (hook: HookResult) => void;
}

function scoreColor(score: number): string {
  if (score >= 8) return "text-green-400";
  if (score >= 6) return "text-yellow-400";
  return "text-gray-400";
}

function scoreBg(score: number): string {
  if (score >= 8) return "bg-green-500/10";
  if (score >= 6) return "bg-yellow-500/10";
  return "bg-gray-500/10";
}

export default function HookCard({ hook, index, isFavorite, onToggleFavorite }: HookCardProps) {
  const [copied, setCopied] = useState(false);
  const styleClass = STYLE_COLORS[hook.styleTagId] ?? "bg-gray-500/20 text-gray-300";
  const styleLabel = STYLE_LABELS[hook.styleTagId] ?? hook.styleTagId;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(hook.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = hook.text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div
      className="animate-fade-in rounded-xl border border-dark-300 bg-dark-100 p-5
                 transition-all duration-200 hover:border-dark-300 hover:shadow-lg hover:shadow-black/20"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: "both" }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styleClass}`}>
          {styleLabel}
        </span>
        <div className="flex items-center gap-2">
          <span
            className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${scoreBg(hook.clickScore)} ${scoreColor(hook.clickScore)}`}
          >
            ★ {hook.clickScore}/10
          </span>
          <button
            onClick={() => onToggleFavorite(hook)}
            className={`rounded-lg p-1.5 transition-colors ${isFavorite ? "text-yellow-400" : "text-gray-600 hover:text-yellow-400"}`}
            aria-label={isFavorite ? "取消收藏" : "收藏"}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill={isFavorite ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        </div>
      </div>

      <p className="mb-3 text-[15px] leading-relaxed text-gray-100">
        {hook.text}
      </p>

      <p className="mb-3 text-xs leading-relaxed text-gray-500">
        💡 {hook.rationale}
      </p>

      <button
        onClick={handleCopy}
        className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium
                   text-gray-400 transition-colors hover:bg-dark-300 hover:text-gray-200"
      >
        {copied ? (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            已复制
          </>
        ) : (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            复制
          </>
        )}
      </button>
    </div>
  );
}
