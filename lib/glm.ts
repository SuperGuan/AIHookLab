import { HookResult } from "./types";

const GLM_API_URL = "https://open.bigmodel.cn/api/paas/v4/chat/completions";

interface GLMMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface GLMResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

export async function callGLM(
  system: string,
  user: string,
  apiKey: string
): Promise<HookResult[]> {
  const messages: GLMMessage[] = [
    { role: "system", content: system },
    { role: "user", content: user },
  ];

  const response = await fetch(GLM_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "glm-5.1",
      messages,
      temperature: 0.9,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(`GLM API error: ${response.status} ${text}`);
  }

  const data: GLMResponse = await response.json();
  const content = data.choices[0]?.message?.content;

  if (!content) {
    throw new Error("GLM API returned empty content");
  }

  // Extract JSON from response — handle potential markdown code blocks
  const jsonMatch = content.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    throw new Error("GLM API response does not contain valid JSON array");
  }

  const parsed = JSON.parse(jsonMatch[0]);

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("GLM API returned invalid or empty array");
  }

  const hooks: HookResult[] = parsed.map(
    (item: { hook?: string; style?: string; score?: number; reason?: string }, index: number) => ({
      id: `hook_${Date.now()}_${index}`,
      hook: item.hook ?? "",
      style: item.style ?? "未知",
      score: typeof item.score === "number" ? item.score : 5,
      reason: item.reason ?? "",
    })
  );

  return hooks;
}
