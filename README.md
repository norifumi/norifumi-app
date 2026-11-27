This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## ゴミ出し記録（Supabase）の設定

「ゴミ出しできた！」の記録は Supabase に保存します。端末ごとに匿名ユーザーとしてサインインし、
Row Level Security で自分の記録だけを読み書きできます。環境変数が未設定の場合、記録ボタンは表示されません。

1. Supabase の SQL Editor で `supabase/migrations/20261127000000_create_gomi_logs.sql` を実行する
2. Authentication → Sign In / Providers で **Allow anonymous sign-ins** を有効にする
3. Project Settings → API の値を環境変数に設定する（ローカルは `.env.local`、本番は Vercel の Environment Variables）

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=（anon / publishable キー）
```

`NEXT_PUBLIC_` の値はビルド時に埋め込まれるため、Vercel で設定・変更した後は再デプロイが必要です。

## 分別検索のデータ更新

「このごみ、いつ出せる？」は那須塩原市「ごみ分別一覧」（Excel）から生成した `app/gomi/bunbetsu.json` を使います。
市が一覧を更新したら、手順は `scripts/import-bunbetsu.mjs` 冒頭のコメントを参照して再生成してください。
