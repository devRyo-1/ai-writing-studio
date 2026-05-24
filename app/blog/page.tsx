"use client";

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import StreamingResult from "@/components/StreamingResult";

export default function BlogPage() {
  const [theme, setTheme] = useState("");
  const [keywords, setKeywords] = useState("");
  const [length, setLength] = useState("medium");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!theme.trim()) return;

    setResult("");
    setIsLoading(true);

    const res = await fetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ theme, keywords, length }),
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
      title="ブログ生成"
      titleEn="Blog Writing"
      description="テーマとキーワードを入力すると、SEOを意識したブログ記事をマークダウン形式で生成します。"
    >
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="field-label">
            テーマ <span style={{ color: "var(--rust)" }}>*</span>
          </label>
          <input
            type="text"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            placeholder="例: Next.jsでWebアプリを作る方法"
            className="field-input"
            required
          />
        </div>

        <div>
          <label className="field-label">キーワード（カンマ区切り、任意）</label>
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="例: React, TypeScript, Tailwind CSS"
            className="field-input"
          />
        </div>

        <div>
          <label className="field-label">文字数</label>
          <select
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="field-select"
          >
            <option value="short">短め — 500文字</option>
            <option value="medium">標準 — 1000文字</option>
            <option value="long">長め — 2000文字</option>
          </select>
        </div>

        <div>
          <button type="submit" disabled={isLoading} className="btn-primary">
            {isLoading ? "生成中..." : "記事を生成する"}
          </button>
        </div>
      </form>

      <StreamingResult text={result} isLoading={isLoading} />
    </ToolLayout>
  );
}
