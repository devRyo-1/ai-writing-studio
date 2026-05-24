"use client";

import { useState } from "react";

export default function StreamingResult({
  text,
  isLoading,
}: {
  text: string;
  isLoading: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isLoading && !text) return null;

  const isError = text.startsWith("[エラー]");

  return (
    <div
      style={{
        marginTop: "2.5rem",
        borderLeft: `3px solid ${isError ? "#C4532A" : "var(--rust)"}`,
        backgroundColor: isError ? "var(--rust-light)" : "var(--bg-card)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0.625rem 1.25rem",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <span
          style={{ fontFamily: "var(--font-sans)", color: "var(--stone)" }}
          className="text-xs tracking-widest uppercase"
        >
          {isError ? "エラー" : "生成結果"}
        </span>
        {text && !isLoading && !isError && (
          <button
            onClick={handleCopy}
            style={{ color: copied ? "var(--rust)" : "var(--stone)", fontFamily: "var(--font-sans)" }}
            className="text-xs tracking-wide transition-colors hover:opacity-80"
          >
            {copied ? "コピーしました" : "コピー"}
          </button>
        )}
      </div>

      <div
        style={{ padding: "1.5rem 1.25rem", color: isError ? "var(--rust-dark)" : "var(--ink)" }}
        className="text-sm leading-relaxed whitespace-pre-wrap min-h-20"
      >
        {isLoading && !text ? (
          <span style={{ color: "var(--stone)" }}>生成中...</span>
        ) : (
          text
        )}
        {isLoading && (
          <span style={{ color: "var(--rust)" }} className="animate-pulse">
            ▌
          </span>
        )}
      </div>
    </div>
  );
}
