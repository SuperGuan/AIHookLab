import { NextRequest, NextResponse } from "next/server";
import { GenerateRequest, Platform, ContentType } from "@/lib/types";
import { buildPrompt } from "@/lib/prompt";
import { callLLM } from "@/lib/llm";

const VALID_PLATFORMS: Platform[] = [
  "xiaohongshu",
  "douyin",
  "bilibili",
  "youtube",
  "x",
];

const VALID_CONTENT_TYPES: ContentType[] = [
  "video",
  "image_text",
  "product_ad",
  "tutorial",
  "opinion",
];

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const { topic, platform, contentType } = body;

    // Validate topic
    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return NextResponse.json(
        { error: "主题不能为空" },
        { status: 400 }
      );
    }

    // Validate platform
    if (!VALID_PLATFORMS.includes(platform)) {
      return NextResponse.json(
        { error: "无效的平台选择" },
        { status: 400 }
      );
    }

    // Validate contentType
    if (!VALID_CONTENT_TYPES.includes(contentType)) {
      return NextResponse.json(
        { error: "无效的内容类型选择" },
        { status: 400 }
      );
    }

    // Check API key
    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey || apiKey.trim().length === 0) {
      return NextResponse.json(
        { error: "API key not configured. Please set DEEPSEEK_API_KEY in .env.local" },
        { status: 422 }
      );
    }

    // Build prompt and call LLM
    const { system, user } = buildPrompt(platform, contentType, topic.trim());
    const hooks = await callLLM(system, user, apiKey);

    return NextResponse.json({ hooks });
  } catch (error) {
    console.error("Generate error:", error);
    const message =
      error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
