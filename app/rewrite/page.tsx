"use client";

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import StreamingResult from "@/components/StreamingResult";

const directions = [
  { value: "concise", label: "簡潔に", desc: "無駄を省いてスッキリ" },
  { value: "polite", label: "丁寧に", desc: "ビジネス向けに格上げ" },
  { value: "readable", label: "読みやすく", desc: "自然な流れに改善" },
];

export default function RewritePage() {
  const [text, setText] = useState("");
  const [direction, setDirection] = useState("readable");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setResult("");
    setIsLoading(true);

    const res = await fetch("/api/rewrite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, direction }),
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
      title="リライト"
      titleEn="Rewrite"
      description="文章を貼り付けて方向性を選ぶと、指定スタイルに書き直します。"
    >
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="field-label">
            改善したい文章 <span style={{ color: "var(--rust)" }}>*</span>
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="改善したい文章をここに入力してください..."
            rows={6}
            className="field-textarea"
            required
          />
        </div>

        <div>
          <label className="field-label">改善の方向性</label>
          <div className="flex gap-3">
            {directions.map(({ value, label, desc }) => (
              <label
                key={value}
                style={{
                  border: direction === value ? "1px solid var(--rust)" : "1px solid var(--border)",
                  backgroundColor: direction === value ? "var(--rust-light)" : "var(--bg-card)",
                  padding: "12px 16px",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
                className="flex-1 text-center"
              >
                <input
                  type="radio"
                  name="direction"
                  value={value}
                  checked={direction === value}
                  onChange={(e) => setDirection(e.target.value)}
                  className="sr-only"
                />
                <div
                  style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
                  className="text-lg italic font-medium mb-1"
                >
                  {label}
                </div>
                <div style={{ color: "var(--stone)" }} className="text-xs">
                  {desc}
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <button type="submit" disabled={isLoading} className="btn-primary">
            {isLoading ? "リライト中..." : "リライトする"}
          </button>
        </div>
      </form>

      <StreamingResult text={result} isLoading={isLoading} />
    </ToolLayout>
  );
}
