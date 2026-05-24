import Link from "next/link";

const tools = [
  {
    href: "/blog",
    index: "01",
    name: "ブログ生成",
    nameEn: "Blog Writing",
    desc: "テーマとキーワードを入力するだけで、SEOを意識した構成の日本語ブログ記事を自動生成します。",
  },
  {
    href: "/email",
    index: "02",
    name: "メール作成",
    nameEn: "Email Drafting",
    desc: "件名と状況を伝えるだけで、場面に合ったビジネスメールの文章を作成します。",
  },
  {
    href: "/summarize",
    index: "03",
    name: "要約",
    nameEn: "Summarize",
    desc: "長い文章をペーストすると、要点の箇条書きと簡潔なまとめ文を生成します。",
  },
  {
    href: "/rewrite",
    index: "04",
    name: "リライト",
    nameEn: "Rewrite",
    desc: "文章を貼り付けて方向性を選ぶと、簡潔・丁寧・読みやすいに書き直します。",
  },
];

export default function HomePage() {
  return (
    <div style={{ maxWidth: "720px", margin: "0 auto", padding: "3rem 2rem" }}>
      {/* Hero */}
      <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "2.5rem", marginBottom: "0" }}>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.625rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--stone)",
            marginBottom: "1rem",
          }}
        >
          AI Writing Studio
        </p>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "2rem" }}>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "5rem",
              fontStyle: "italic",
              fontWeight: 500,
              color: "var(--ink)",
              lineHeight: 0.9,
              margin: 0,
            }}
          >
            文筆
          </h1>
          <p style={{ color: "var(--stone)", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: "260px", margin: 0 }}>
            Gemini AIを使って文章作成・要約・リライトを効率化するパーソナルライティングスタジオ。
          </p>
        </div>
      </div>

      {/* Tool list */}
      <div>
        {tools.map(({ href, index, name, nameEn, desc }) => (
          <Link
            key={href}
            href={href}
            style={{
              display: "block",
              borderBottom: "1px solid var(--border)",
              padding: "1.75rem 0",
              textDecoration: "none",
            }}
            className="tool-link"
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "1.5rem" }}>
              <span
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "0.75rem",
                  fontStyle: "italic",
                  color: "var(--stone-light)",
                  minWidth: "20px",
                  paddingTop: "4px",
                }}
              >
                {index}
              </span>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", marginBottom: "0.5rem" }}>
                  <h2
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.75rem",
                      fontStyle: "italic",
                      fontWeight: 500,
                      color: "var(--ink)",
                      margin: 0,
                    }}
                  >
                    {name}
                  </h2>
                  <span
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "0.625rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--stone)",
                    }}
                  >
                    {nameEn}
                  </span>
                </div>
                <p style={{ color: "var(--stone)", fontSize: "0.875rem", lineHeight: 1.65, margin: 0 }}>
                  {desc}
                </p>
              </div>

              <span
                style={{
                  color: "var(--border)",
                  fontSize: "1.25rem",
                  paddingTop: "4px",
                  transition: "color 0.15s, transform 0.15s",
                }}
              >
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
