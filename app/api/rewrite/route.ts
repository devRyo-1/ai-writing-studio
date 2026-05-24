import { GoogleGenAI } from "@google/genai";
import { NextRequest } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(req: NextRequest) {
  const { text, direction } = await req.json();

  const directionGuide =
    direction === "concise"
      ? "より簡潔で無駄のない文章に書き直してください。重複表現や回りくどい表現を削除し、スッキリさせてください。"
      : direction === "polite"
      ? "より丁寧でフォーマルな文章に書き直してください。ビジネスシーンにふさわしい表現にしてください。"
      : "より読みやすく、自然な流れになるように書き直してください。文章の構造や語順を改善してください。";

  const prompt = `以下の文章を${directionGuide}

---
${text}
---

改善した文章のみを出力してください。解説は不要です。`;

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
