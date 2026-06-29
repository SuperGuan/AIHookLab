"use client";

import { useState } from "react";
import { Platform, ContentType } from "@/lib/types";
import { PLATFORMS, CONTENT_TYPES } from "@/lib/constants";

interface InputPanelProps {
  onGenerate: (params: {
    topic: string;
    platform: Platform;
    contentType: ContentType;
    context?: string;
  }) => void;
  loading: boolean;
}

export default function InputPanel({ onGenerate, loading }: InputPanelProps) {
  const [topic, setTopic] = useState("");
  const [context, setContext] = useState("");
  const [platform, setPlatform] = useState<Platform>("xiaohongshu");
  const [contentType, setContentType] = useState<ContentType>("video");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || loading) return;
    onGenerate({
      topic: topic.trim(),
      platform,
      contentType,
      context: context.trim().length > 0 ? context.trim() : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-5 px-4">
      {/* Topic input */}
      <div>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="输入你的主题，例如：如何高效学习英语"
          className="w-full rounded-xl border border-dark-300 bg-dark-200 px-5 py-4 text-base
                     text-gray-100 placeholder-gray-500 outline-none transition-colors
                     focus:border-accent focus:ring-1 focus:ring-accent"
          disabled={loading}
        />
      </div>

      {/* Platform pills */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-400">
          平台
        </label>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPlatform(p.value)}
              className={`pill ${platform === p.value ? "pill-active" : ""}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content type pills */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-400">
          内容类型
        </label>
        <div className="flex flex-wrap gap-2">
          {CONTENT_TYPES.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setContentType(c.value)}
              className={`pill ${contentType === c.value ? "pill-active" : ""}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-400">
            补充信息（可选）
          </label>
          <span className={`text-xs ${context.length >= 200 ? "text-yellow-400" : "text-gray-600"}`}>
            {context.length}/200
          </span>
        </div>
        <textarea
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder="例如：受众、账号定位、产品卖点、语气、禁用词等"
          className="min-h-[88px] w-full resize-none rounded-xl border border-dark-300 bg-dark-200 px-5 py-4 text-sm
                     text-gray-100 placeholder-gray-500 outline-none transition-colors
                     focus:border-accent focus:ring-1 focus:ring-accent"
          disabled={loading}
          maxLength={200}
        />
      </div>

      {/* Generate button */}
      <button
        type="submit"
        disabled={loading || !topic.trim()}
        className="w-full rounded-xl bg-accent py-4 text-base font-semibold text-dark
                   transition-all hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/20
                   disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                strokeDasharray="31.4 31.4"
                strokeLinecap="round"
              />
            </svg>
            生成中...
          </span>
        ) : (
          "✨ 生成 Hook"
        )}
      </button>
    </form>
  );
}
