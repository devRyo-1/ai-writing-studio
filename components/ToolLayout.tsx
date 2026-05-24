export default function ToolLayout({
  title,
  titleEn,
  description,
  children,
}: {
  title: string;
  titleEn: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ maxWidth: "680px", margin: "0 auto", padding: "3rem 2rem" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "1.5rem", marginBottom: "2.5rem" }}>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.625rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--stone)",
            marginBottom: "0.5rem",
          }}
        >
          {titleEn}
        </p>
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "2.5rem",
            fontStyle: "italic",
            fontWeight: 500,
            color: "var(--ink)",
            lineHeight: 1.1,
            margin: "0 0 0.5rem 0",
          }}
        >
          {title}
        </h1>
        <p style={{ color: "var(--stone)", fontSize: "0.875rem", lineHeight: 1.65, margin: 0 }}>
          {description}
        </p>
      </div>

      {children}
    </div>
  );
}
