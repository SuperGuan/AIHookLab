import { Platform, ContentType, StyleTagId } from "./types";

export const PLATFORMS: { value: Platform; label: string }[] = [
  { value: "xiaohongshu", label: "小红书" },
  { value: "douyin", label: "抖音" },
  { value: "bilibili", label: "B站" },
  { value: "youtube", label: "YouTube" },
  { value: "x", label: "X" },
];

export const CONTENT_TYPES: { value: ContentType; label: string }[] = [
  { value: "video", label: "视频" },
  { value: "image_text", label: "图文" },
  { value: "product_ad", label: "产品广告" },
  { value: "tutorial", label: "教程" },
  { value: "opinion", label: "观点帖" },
];

export const STYLE_TAGS: { id: StyleTagId; label: string; color: string }[] = [
  { id: "PAIN_POINT", label: "痛点直击", color: "bg-red-500/20 text-red-300" },
  { id: "SUSPENSE", label: "悬念反转", color: "bg-purple-500/20 text-purple-300" },
  { id: "ANTI_COMMONSENSE", label: "反常识", color: "bg-yellow-500/20 text-yellow-300" },
  { id: "DATA_SHOCK", label: "数据冲击", color: "bg-blue-500/20 text-blue-300" },
  { id: "AUTHORITY", label: "权威背书", color: "bg-indigo-500/20 text-indigo-300" },
  { id: "CONTRAST", label: "对比冲突", color: "bg-cyan-500/20 text-cyan-300" },
  { id: "STORY", label: "故事开场", color: "bg-green-500/20 text-green-300" },
  { id: "CHECKLIST", label: "清单步骤", color: "bg-orange-500/20 text-orange-300" },
  { id: "MISTAKE_FIX", label: "纠错避坑", color: "bg-pink-500/20 text-pink-300" },
  { id: "RESULT_PROMISE", label: "强结果承诺", color: "bg-teal-500/20 text-teal-300" },
];

export const STYLE_LABELS: Record<StyleTagId, string> = Object.fromEntries(
  STYLE_TAGS.map((t) => [t.id, t.label])
) as Record<StyleTagId, string>;

export const STYLE_COLORS: Record<StyleTagId, string> = Object.fromEntries(
  STYLE_TAGS.map((t) => [t.id, t.color])
) as Record<StyleTagId, string>;

export const LEGACY_STYLE_TO_ID: Record<string, StyleTagId> = {
  痛点型: "PAIN_POINT",
  好奇型: "SUSPENSE",
  反转型: "SUSPENSE",
  数字型: "DATA_SHOCK",
  权威型: "AUTHORITY",
  对比型: "CONTRAST",
  故事型: "STORY",
  场景型: "CHECKLIST",
  情绪型: "ANTI_COMMONSENSE",
  挑战型: "RESULT_PROMISE",
};
