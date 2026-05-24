# AIライティングツール — プロジェクト概要

## プロジェクトの目的

個人利用向けのAIライティングツール。Claude APIを活用し、日本語の文章作成・要約・リライトを効率化する。

## 技術スタック

| 項目 | 採用技術 |
|------|---------|
| フレームワーク | Next.js 16 (App Router) |
| 言語 | TypeScript |
| スタイリング | Tailwind CSS |
| AI | Anthropic SDK + claude-sonnet-4-6 |
| ストリーミング | Anthropic SDK の `messages.stream()` を ReadableStream でラップ |

## 機能一覧

| 機能 | ルート | API |
|------|--------|-----|
| ブログ記事生成 | `/blog` | `POST /api/blog` |
| メール文章作成 | `/email` | `POST /api/email` |
| 記事・文章の要約 | `/summarize` | `POST /api/summarize` |
| 文章のリライト | `/rewrite` | `POST /api/rewrite` |

## ディレクトリ構成

```
ai-web-application/
├── app/
│   ├── layout.tsx          # 共通レイアウト（Navbarを含む）
│   ├── page.tsx            # トップページ（ツール一覧カード）
│   ├── blog/page.tsx       # ブログ記事生成ページ
│   ├── email/page.tsx      # メール文章作成ページ
│   ├── summarize/page.tsx  # 要約ページ
│   ├── rewrite/page.tsx    # リライトページ
│   └── api/
│       ├── blog/route.ts
│       ├── email/route.ts
│       ├── summarize/route.ts
│       └── rewrite/route.ts
├── components/
│   ├── Navbar.tsx          # ナビゲーションバー（アクティブリンクハイライト）
│   ├── ToolLayout.tsx      # 各ツール共通レイアウト
│   └── StreamingResult.tsx # ストリーミング結果表示 + コピーボタン
└── docs/
    └── overview.md         # このファイル
```

## API設計パターン

すべてのAPI RouteはAnthropicの `messages.stream()` を使い、テキストをストリーミングで返す統一パターン。

```typescript
const stream = client.messages.stream({
  model: "claude-sonnet-4-6",
  max_tokens: 2000,
  messages: [{ role: "user", content: prompt }],
});

const readable = new ReadableStream({
  async start(controller) {
    for await (const chunk of stream) {
      if (chunk.type === "content_block_delta" && chunk.delta.type === "text_delta") {
        controller.enqueue(new TextEncoder().encode(chunk.delta.text));
      }
    }
    controller.close();
  },
});

return new Response(readable, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
```

フロントエンド側は `fetch` + `ReadableStream` のリーダーでストリームを受け取り、`useState` で逐次表示する。

## 各APIの入力・プロンプト設計

### ブログ記事生成 (`/api/blog`)
- 入力: `theme`（テーマ）, `keywords`（キーワード）, `length`（short/medium/long）
- プロンプト: SEOを意識した見出し付き日本語ブログ記事をマークダウンで生成

### メール文章作成 (`/api/email`)
- 入力: `subject`（件名）, `situation`（状況・背景）, `tone`（formal/normal/casual）
- プロンプト: 文体指定付きのビジネスメールを生成（件名・挨拶・本文・締め・署名欄）

### 記事・文章の要約 (`/api/summarize`)
- 入力: `text`（本文）, `summaryLength`（short/medium/long）
- プロンプト: 【要点】箇条書き + 【まとめ】要約文の形式で出力

### 文章のリライト (`/api/rewrite`)
- 入力: `text`（元の文章）, `direction`（concise/polite/readable）
- プロンプト: 方向性に合わせて書き直した文章のみを出力（解説なし）

## セットアップ

```bash
# 1. 依存関係インストール
npm install

# 2. 環境変数を設定
# .env.local に ANTHROPIC_API_KEY を記入

# 3. 開発サーバー起動
npm run dev
# → http://localhost:3000
```

## 環境変数

```
ANTHROPIC_API_KEY=your_api_key_here
```
