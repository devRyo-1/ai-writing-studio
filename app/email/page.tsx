"use client";

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import StreamingResult from "@/components/StreamingResult";

export default function EmailPage() {
  const [subject, setSubject] = useState("");
  const [situation, setSituation] = useState("");
  const [tone, setTone] = useState("normal");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !situation.trim()) return;

    setResult("");
    setIsLoading(true);

    const res = await fetch("/api/email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, situation, tone }),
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
      title="メール作成"
      titleEn="Email Drafting"
      description="件名と状況を入力すると、場面に合ったビジネスメールの文章を生成します。"
    >
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="field-label">
            件名 <span style={{ color: "var(--rust)" }}>*</span>
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="例: 先日の打ち合わせのお礼"
            className="field-input"
            required
          />
        </div>

        <div>
          <label className="field-label">
            状況・背景 <span style={{ color: "var(--rust)" }}>*</span>
          </label>
          <textarea
            value={situation}
            onChange={(e) => setSituation(e.target.value)}
            placeholder="例: 先週水曜に新製品の説明を受け、提案書送付のお礼と次回の打ち合わせを調整したい"
            rows={4}
            className="field-textarea"
            required
          />
        </div>

        <div>
          <label className="field-label">文体</label>
          <div className="flex gap-3">
            {[
              { value: "formal", label: "丁寧", desc: "フォーマル" },
              { value: "normal", label: "標準", desc: "ビジネス" },
              { value: "casual", label: "カジュアル", desc: "ラフ" },
            ].map(({ value, label, desc }) => (
              <label
                key={value}
                style={{
                  border: tone === value ? "1px solid var(--rust)" : "1px solid var(--border)",
                  backgroundColor: tone === value ? "var(--rust-light)" : "var(--bg-card)",
                  padding: "10px 16px",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
                className="flex-1 text-center"
              >
                <input
                  type="radio"
                  name="tone"
                  value={value}
                  checked={tone === value}
                  onChange={(e) => setTone(e.target.value)}
                  className="sr-only"
                />
                <div style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
                     className="text-base italic font-medium">{label}</div>
                <div style={{ color: "var(--stone)" }} className="text-xs mt-0.5">{desc}</div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <button type="submit" disabled={isLoading} className="btn-primary">
            {isLoading ? "生成中..." : "メールを生成する"}
          </button>
        </div>
      </form>

      <StreamingResult text={result} isLoading={isLoading} />
    </ToolLayout>
  );
}
