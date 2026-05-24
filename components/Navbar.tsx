"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/blog", label: "ブログ生成" },
  { href: "/email", label: "メール" },
  { href: "/summarize", label: "要約" },
  { href: "/rewrite", label: "リライト" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--bg)" }}
      className="sticky top-0 z-50"
    >
      <div className="max-w-5xl mx-auto px-8 flex items-center justify-between h-14">
        <Link
          href="/"
          style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
          className="text-2xl italic font-medium tracking-tight"
        >
          文筆
        </Link>

        <div className="flex items-center gap-8">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                style={{
                  fontFamily: "var(--font-sans)",
                  color: active ? "var(--rust)" : "var(--stone)",
                  borderBottom: active ? "1px solid var(--rust)" : "1px solid transparent",
                  paddingBottom: "2px",
                }}
                className="text-xs font-medium tracking-widest uppercase transition-all duration-150"
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
