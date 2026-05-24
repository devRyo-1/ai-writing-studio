import { GoogleGenAI } from "@google/genai";
import { NextRequest } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(req: NextRequest) {
  const { text, summaryLength } = await req.json();

  const lengthGuide =
    summaryLength === "short"
      ? "3行以内で簡潔に"
      : summaryLength === "long"
      ? "詳しく（200〜300文字程度）"
      : "100〜150文字程度で";

  const prompt = `以下の文章を${lengthGuide}要約してください。

---
${text}
---

以下の形式で出力してください:

【要点】
・（箇条書きで3〜5点）

【まとめ】
（要約文）`;

  let response;
  try {
    response = await ai.models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "生成中にエラーが発生しました";
    const is429 = msg.includes("429") || msg.includes("quota") || msg.includes("RESOURCE_EXHAUSTED");
    return new Response(
      is429
        ? "APIのクォータ制限に達しました。Google AI Studio でAPIキーのクォータ設定をご確認ください。"
        : `エラーが発生しました: ${msg}`,
      { status: is429 ? 429 : 500, headers: { "Content-Type": "text/plain; charset=utf-8" } }
    );
  }

  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of response) {
        controller.enqueue(new TextEncoder().encode(chunk.text));
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
