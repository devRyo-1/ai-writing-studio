import { GoogleGenAI } from "@google/genai";
import { NextRequest } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(req: NextRequest) {
  const { theme, keywords, length } = await req.json();

  const lengthGuide =
    length === "short" ? "500文字程度" : length === "long" ? "2000文字程度" : "1000文字程度";

  const prompt = `以下のテーマとキーワードでSEOを意識した日本語のブログ記事を書いてください。

テーマ: ${theme}
キーワード: ${keywords || "なし"}
文字数目安: ${lengthGuide}

記事は以下の構成で書いてください:
- タイトル（##）
- 導入文
- 本文（## 見出しを2〜4つ使って）
- まとめ

マークダウン形式で出力してください。`;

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
