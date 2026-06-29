import { Platform, ContentType } from "./types";
import { PLATFORMS, CONTENT_TYPES, STYLE_TAGS } from "./constants";

const PLATFORM_TIPS: Record<Platform, string> = {
  xiaohongshu:
    "小红书风格：标题党、善用emoji、生活化亲切语气、种草感强",
  douyin:
    "抖音风格：前3秒决定留存，需要极强冲击力和节奏感，口语化",
  bilibili:
    "B站风格：偏硬核/有趣，UP主人设感，适度玩梗，信息密度高",
  youtube:
    "YouTube风格：标题+封面双驱动，信息量要足，英语受众为主时用英文",
  x: "X(Twitter)风格：简洁犀利，观点鲜明，一句话抓住注意力",
};

export function buildPrompt(
  platform: Platform,
  contentType: ContentType,
  topic: string,
  context?: string
) {
  const platformLabel = PLATFORMS.find((p) => p.value === platform)?.label ?? platform;
  const contentTypeLabel = CONTENT_TYPES.find((c) => c.value === contentType)?.label ?? contentType;
  const tip = PLATFORM_TIPS[platform];
  const styleLines = STYLE_TAGS.map((t) => `- ${t.id}: ${t.label}`).join("\n");

  const system = `你是一位精通各平台爆款内容策略的文案专家。你的任务是根据用户给定的主题、平台和内容类型，生成10个不同风格的爆款开头hook。

规则：
1. 必须生成10条，且每条的角度/结构明显不同，禁止同义改写
2. styleTagId 必须从以下固定枚举中选择（不要输出其他值）：
${styleLines}
2. hook必须适配目标平台的内容生态和用户习惯。${tip}
3. 点击欲评分1-10，10为最强
4. 严格以JSON数组格式返回，不要输出任何其他内容

返回格式：
[
  {
    "text": "hook文案",
    "styleTagId": "PAIN_POINT",
    "clickScore": 8,
    "rationale": "推荐理由"
  }
]`;

  const contextLine = context && context.trim().length > 0 ? `\n补充信息：${context.trim()}` : "";

  const user = `主题：${topic}
平台：${platformLabel}
内容类型：${contentTypeLabel}${contextLine}`;

  return { system, user };
}
