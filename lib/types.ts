export type Platform = "xiaohongshu" | "douyin" | "bilibili" | "youtube" | "x";

export type ContentType = "video" | "image_text" | "product_ad" | "tutorial" | "opinion";

export interface HookResult {
  id: string;
  hook: string;
  style: string;
  score: number;
  reason: string;
}

export interface GenerateRequest {
  topic: string;
  platform: Platform;
  contentType: ContentType;
}

export interface Generation {
  id: string;
  topic: string;
  platform: Platform;
  contentType: ContentType;
  hooks: HookResult[];
  createdAt: string;
  starred: boolean;
}
