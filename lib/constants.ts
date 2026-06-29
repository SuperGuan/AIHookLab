import { Platform, ContentType } from "./types";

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

export const STYLE_COLORS: Record<string, string> = {
  反转型: "bg-purple-500/20 text-purple-300",
  数字型: "bg-blue-500/20 text-blue-300",
  痛点型: "bg-red-500/20 text-red-300",
  好奇型: "bg-yellow-500/20 text-yellow-300",
  故事型: "bg-green-500/20 text-green-300",
  对比型: "bg-cyan-500/20 text-cyan-300",
  权威型: "bg-indigo-500/20 text-indigo-300",
  场景型: "bg-orange-500/20 text-orange-300",
  情绪型: "bg-pink-500/20 text-pink-300",
  挑战型: "bg-teal-500/20 text-teal-300",
};
