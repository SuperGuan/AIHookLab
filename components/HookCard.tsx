"use client";

import { useState } from "react";
import { HookResult } from "@/lib/types";
import { STYLE_COLORS } from "@/lib/constants";

interface HookCardProps {
  hook: HookResult;
  index: number;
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

export default function HookCard({ hook, index }: HookCardProps) {
  const [copied, setCopied] = useState(false);
  const styleClass = STYLE_COLORS[hook.style] ?? "bg-gray-500/20 text-gray-300";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(hook.hook);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = hook.hook;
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
          {hook.style}
        </span>
        <span
          className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${scoreBg(hook.score)} ${scoreColor(hook.score)}`}
        >
          ★ {hook.score}/10
        </span>
      </div>

      <p className="mb-3 text-[15px] leading-relaxed text-gray-100">
        {hook.hook}
      </p>

      <p className="mb-3 text-xs leading-relaxed text-gray-500">
        💡 {hook.reason}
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
