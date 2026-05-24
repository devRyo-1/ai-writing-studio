"use client";

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import StreamingResult from "@/components/StreamingResult";

export default function SummarizePage() {
  const [text, setText] = useState("");
  const [summaryLength, setSummaryLength] = useState("medium");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setResult("");
    setIsLoading(true);

    const res = await fetch("/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, summaryLength }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      setResult(`[エラー] ${errorText}`);
      setIsLoading(false);
      return;
    }

    const reader = res.body!.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      setResult((prev) => prev + decoder.decode(value));
    }

    setIsLoading(false);
  };

  return (
    <ToolLayout
      title="要約"
      titleEn="Summarize"
      description="長い文章をペーストすると、要点の箇条書きと簡潔なまとめ文を生成します。"
    >
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="field-label">
            要約したい文章 <span style={{ color: "var(--rust)" }}>*</span>
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="要約したい記事や文章をここにペーストしてください..."
            rows={8}
            className="field-textarea"
            required
          />
          <p style={{ color: "var(--stone-light)", fontFamily: "var(--font-sans)" }}
             className="text-xs mt-2">
            {text.length.toLocaleString()} 文字
          </p>
        </div>

        <div>
          <label className="field-label">要約の長さ</label>
          <select
            value={summaryLength}
            onChange={(e) => setSummaryLength(e.target.value)}
            className="field-select"
          >
            <option value="short">短め — 3行以内</option>
            <option value="medium">標準 — 100〜150文字</option>
            <option value="long">詳しく — 200〜300文字</option>
          </select>
        </div>

        <div>
          <button type="submit" disabled={isLoading} className="btn-primary">
            {isLoading ? "要約中..." : "要約する"}
          </button>
        </div>
      </form>

      <StreamingResult text={result} isLoading={isLoading} />
    </ToolLayout>
  );
}
