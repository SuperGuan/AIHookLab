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
    const { topic, platform, contentType, context } = body;

    // Validate topic
    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return NextResponse.json(
        { error: { code: "EMPTY_TOPIC", message: "主题不能为空" } },
        { status: 400 }
      );
    }

    // Validate platform
    if (!VALID_PLATFORMS.includes(platform)) {
      return NextResponse.json(
        { error: { code: "INVALID_PLATFORM", message: "无效的平台选择" } },
        { status: 400 }
      );
    }

    // Validate contentType
    if (!VALID_CONTENT_TYPES.includes(contentType)) {
      return NextResponse.json(
        { error: { code: "INVALID_CONTENT_TYPE", message: "无效的内容类型选择" } },
        { status: 400 }
      );
    }

    if (
      context !== undefined &&
      (typeof context !== "string" || context.length > 200)
    ) {
      return NextResponse.json(
        { error: { code: "INVALID_CONTEXT", message: "补充信息需为 0-200 字" } },
        { status: 400 }
      );
    }

    // Check API key
    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey || apiKey.trim().length === 0) {
      return NextResponse.json(
        {
          error: {
            code: "MISSING_API_KEY",
            message: "未配置 DeepSeek API Key",
            action:
              "本地：在 web/aihooklab/.env.local 添加 DEEPSEEK_API_KEY=your_key 并重启 dev server；部署到 Vercel：在 Project Settings → Environment Variables 配置同名变量",
          },
        },
        { status: 500 }
      );
    }

    // Build prompt and call LLM
    const { system, user } = buildPrompt(
      platform,
      contentType,
      topic.trim(),
      typeof context === "string" ? context.trim() : undefined
    );
    const hooks = await callLLM(system, user, apiKey);

    const model = process.env.DEEPSEEK_MODEL?.trim() || "deepseek-v4-flash";
    return NextResponse.json({ items: hooks, meta: { model } });
  } catch (error) {
    console.error("Generate error:", error);
    const message =
      error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message } },
      { status: 500 }
    );
  }
}
