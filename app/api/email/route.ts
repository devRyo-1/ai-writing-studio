import { GoogleGenAI } from "@google/genai";
import { NextRequest } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(req: NextRequest) {
  const { subject, situation, tone } = await req.json();

  const toneGuide =
    tone === "formal"
      ? "非常に丁寧でフォーマルなビジネス文体"
      : tone === "casual"
      ? "フレンドリーでカジュアルな文体"
      : "標準的なビジネス文体";

  const prompt = `以下の内容でビジネスメールを作成してください。

件名: ${subject}
状況・背景: ${situation}
文体: ${toneGuide}

メールは以下の構成で書いてください:
- 件名（件名: で始める）
- 宛先の挨拶
- 本文
- 締めの言葉
- 署名欄（【署名】と書いておく）

日本語で自然なビジネスメールを書いてください。`;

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
