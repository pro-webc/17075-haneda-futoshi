完了: `npm run build` 成功。全9ページが静的生成されました。

**作成ファイル一覧:**

**Core:**
- `app/globals.css` - デザイントークン (oklch配色, fluid type, spacing, motion)
- `app/layout.tsx` - Outfit / Figtree / Noto Sans JP フォント読み込み + Header/Footer

**共有コンポーネント (components/):**
- `ImagePlaceholder.tsx` - Manus画像差し替え用フック
- `ScrollReveal.tsx` - IntersectionObserver スクロールアニメーション
- `Header.tsx` - sticky nav + 透過→blur切替 + mobile hamburger
- `Footer.tsx` - 3カラムフッター
- `SubHero.tsx` - 下層ページ共通ヒーロー (props で画像差し替え可)
- `FaqAccordion.tsx` - FAQ アコーディオン
- `ContactForm.tsx` - お問い合わせフォーム
- `ContactCtaSection.tsx` - 電話CTA (5月受付開始暫定表示)

**TOPセクション (components/):**
- `HeroSection.tsx` - 全幅背景画像hero + overlay + CTA
- `WhySection.tsx` - 代表の想い (asymmetric 2-col)
- `SchoolOverviewSection.tsx` - 5日間スクール概要 (3 card grid)
- `ReasonsSection.tsx` - 選ばれる理由 (4項目 editorial 縦リスト)
- `AchievementSection.tsx` - 実績 (単一statement, primary-50背景)
- `BlogPreviewSection.tsx` - コラムプレビュー (3 card grid)
- `CompanyOverviewSection.tsx` - 会社概要スニペット (key-value)

**ページ:**
- `app/page.tsx` (TOP)
- `app/school/page.tsx` (新ラーメン学校 - 11セクション)
- `app/about/page.tsx` (代表紹介)
- `app/company/page.tsx` (会社概要 + Google Maps)
- `app/blog/page.tsx` (コラム一覧)
- `app/contact/page.tsx` (電話CTA + スケジュール + フォーム)