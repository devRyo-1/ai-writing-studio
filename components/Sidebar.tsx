"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/blog", index: "01", label: "ブログ生成" },
  { href: "/email", index: "02", label: "メール作成" },
  { href: "/summarize", index: "03", label: "要約" },
  { href: "/rewrite", index: "04", label: "リライト" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: "220px",
        minWidth: "220px",
        backgroundColor: "var(--bg-card)",
        borderRight: "1px solid var(--border)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        padding: "2rem 1.5rem",
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto",
      }}
    >
      {/* Brand */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.625rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--stone)",
            marginBottom: "6px",
          }}
        >
          AI Writing Studio
        </p>
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "2rem",
            fontStyle: "italic",
            fontWeight: 500,
            color: "var(--ink)",
            lineHeight: 1,
            marginBottom: "0",
          }}
        >
          文筆
        </h1>
      </Link>

      {/* Divider */}
      <div
        style={{
          height: "1px",
          backgroundColor: "var(--border)",
          margin: "1.75rem 0",
        }}
      />

      {/* Navigation */}
      <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {links.map(({ href, index, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "9px 12px",
                textDecoration: "none",
                backgroundColor: active ? "var(--rust-light)" : "transparent",
                borderLeft: active ? "2px solid var(--rust)" : "2px solid transparent",
                transition: "all 0.15s",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "0.7rem",
                  fontStyle: "italic",
                  color: active ? "var(--rust)" : "var(--stone-light)",
                  minWidth: "16px",
                }}
              >
                {index}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.8125rem",
                  fontWeight: active ? 500 : 400,
                  color: active ? "var(--rust)" : "var(--stone)",
                  letterSpacing: "0.01em",
                }}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
