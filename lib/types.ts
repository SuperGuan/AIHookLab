export type Platform = "xiaohongshu" | "douyin" | "bilibili" | "youtube" | "x";

export type ContentType = "video" | "image_text" | "product_ad" | "tutorial" | "opinion";

export type StyleTagId =
  | "PAIN_POINT"
  | "SUSPENSE"
  | "ANTI_COMMONSENSE"
  | "DATA_SHOCK"
  | "AUTHORITY"
  | "CONTRAST"
  | "STORY"
  | "CHECKLIST"
  | "MISTAKE_FIX"
  | "RESULT_PROMISE";

export interface HookResult {
  id: string;
  text: string;
  styleTagId: StyleTagId;
  clickScore: number;
  rationale: string;
}

export interface GenerateRequest {
  topic: string;
  platform: Platform;
  contentType: ContentType;
  context?: string;
}

export interface Generation {
  id: string;
  topic: string;
  platform: Platform;
  contentType: ContentType;
  context?: string;
  hooks: HookResult[];
  createdAt: string;
}

export interface FavoriteHook extends HookResult {
  topic: string;
  platform: Platform;
  contentType: ContentType;
  context?: string;
  createdAt: string;
}
