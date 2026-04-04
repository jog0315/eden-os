# 𝕏 Post Generator - AI投稿生成＆予約ツール

X（旧Twitter）でフォロワーを増やしたい初心者向けに、バズりやすい投稿をAIで生成し、保存・管理・予約できるツール。

## 機能

- **AI投稿生成**: ジャンル・ターゲット・トーン・キーワードを指定して、バズりやすい投稿を自動生成
- **投稿保存**: 生成した投稿をDBに保存し、ステータス管理（下書き / 予約済 / 投稿済）
- **予約投稿**: 投稿日時を指定して保存。予約一覧からコピーボタンで手動投稿
- **認証**: メール/パスワード または Google ログイン

## 技術スタック

- **フロントエンド**: Next.js (App Router) + TypeScript + Tailwind CSS
- **バックエンド**: Supabase
- **認証**: Supabase Auth
- **データベース**: PostgreSQL (Supabase)
- **AI**: OpenAI API (GPT-4o-mini)

## セットアップ

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.example` をコピーして `.env.local` を作成:

```bash
cp .env.example .env.local
```

以下の値を設定:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
OPENAI_API_KEY=sk-your-openai-api-key
```

### 3. Supabase のセットアップ

1. [Supabase](https://supabase.com) でプロジェクトを作成
2. `supabase/schema.sql` の SQL を SQL Editor で実行
3. Authentication で Email/Password と Google provider を有効化

### 4. 開発サーバーの起動

```bash
npm run dev
```

http://localhost:3000 でアクセス

## API エンドポイント

| メソッド | パス | 説明 |
|---------|------|------|
| POST | /api/generate | AI投稿生成 |
| GET | /api/posts | 投稿一覧取得 |
| POST | /api/posts | 投稿保存 |
| PATCH | /api/posts/:id | 投稿更新 |