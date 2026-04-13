完了: 下層ページ 2群目を作成し、ビルド成功を確認しました。

**作成・更新ファイル:**

- `app/contact/page.tsx` -- お問い合わせ・受講申込ページ (7セクション: Hero, 電話での受講申込, お問い合わせの流れ, フォーム, 対応時間, 個人情報取扱, 最終CTA)
- `app/about/page.tsx` -- 代表紹介・想いページ (7セクション: Hero, プロフィール, 開業ストーリー(タイムライン), 学校を開く理由, 店舗実績, 受講生へのメッセージ, CTA)
- `app/blog/page.tsx` -- 代表コラムページ (5セクション: Hero, 記事一覧+カテゴリフィルター, 学校案内CTA, 最終CTA)
- `components/ContactForm.tsx` -- ドロップダウン+5項目+返信目安表示に更新
- `components/BlogArticles.tsx` -- カテゴリフィルター付き記事一覧 (新規)
- `components/Header.tsx` -- ナビ「ブログ」を「代表コラム」に変更
- `components/Footer.tsx` -- ナビ「ブログ」を「代表コラム」に変更

**変更なし (既存ページ保持):**
- `app/page.tsx` (TOP), `app/school/page.tsx`, `app/company/page.tsx`, その他既存コンポーネント

**ナビゲーション:**
- Header: 新ラーメン学校 /school, 代表紹介 /about, 会社概要 /company, 代表コラム /blog + お問い合わせ(CTAボタン) /contact
- Footer: 上記5ページ全てへのリンク
- 全ページ間のリンク・アンカーリンク (#phone-section, #contact-form) 整合確認済み

`npm run build` 成功。