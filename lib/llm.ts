import { HookResult, StyleTagId } from "./types";
import { STYLE_TAGS, LEGACY_STYLE_TO_ID } from "./constants";

const LLM_API_URL = "https://api.deepseek.com/v1/chat/completions";
const LLM_MODEL = process.env.DEEPSEEK_MODEL?.trim() || "deepseek-v4-flash";

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface ChatResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

export async function callLLM(
  system: string,
  user: string,
  apiKey: string
): Promise<HookResult[]> {
  const messages: ChatMessage[] = [
    { role: "system", content: system },
    { role: "user", content: user },
  ];

  const response = await fetch(LLM_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: LLM_MODEL,
      messages,
      temperature: 0.9,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(`DeepSeek API error: ${response.status} ${text}`);
  }

  const data: ChatResponse = await response.json();
  const content = data.choices[0]?.message?.content;

  if (!content) {
    throw new Error("DeepSeek API returned empty content");
  }

  // Extract JSON from response — handle potential markdown code blocks
  const jsonMatch = content.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    throw new Error("API response does not contain valid JSON array");
  }

  const parsed = JSON.parse(jsonMatch[0]);

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("API returned invalid or empty array");
  }

  const allowed = new Set<StyleTagId>(STYLE_TAGS.map((t) => t.id));

  const hooks: HookResult[] = parsed.map((item: any, index: number) => {
    const rawText = typeof item?.text === "string" ? item.text : item?.hook;
    const text = typeof rawText === "string" ? rawText.trim() : "";

    const candidate =
      (typeof item?.styleTagId === "string" ? item.styleTagId : undefined) ??
      (typeof item?.style === "string" ? LEGACY_STYLE_TO_ID[item.style] : undefined);
    const styleTagId: StyleTagId = allowed.has(candidate as StyleTagId)
      ? (candidate as StyleTagId)
      : "SUSPENSE";

    const rawScore =
      typeof item?.clickScore === "number"
        ? item.clickScore
        : typeof item?.score === "number"
          ? item.score
          : 5;
    const clickScore = Math.max(1, Math.min(10, Math.round(rawScore)));

    const rawRationale = typeof item?.rationale === "string" ? item.rationale : item?.reason;
    const rationale = typeof rawRationale === "string" ? rawRationale.trim() : "";

    return {
      id: `hook_${Date.now()}_${index}`,
      text,
      styleTagId,
      clickScore,
      rationale,
    };
  });

  return hooks;
}
