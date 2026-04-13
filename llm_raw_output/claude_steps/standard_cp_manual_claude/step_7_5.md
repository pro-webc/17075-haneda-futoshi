完了。`npm run build` 成功。

## 手順 7-5 最終調整の実施内容

### ファクトチェック修正
- **ふりがな修正**: 代表者名の読み「はた たいし」を「はねだ ふとし」に修正（`app/company/page.tsx` 2箇所、`app/about/page.tsx` 1箇所）。プロジェクト名 `haneda-futoshi` に基づく正しい読み。

### コンテンツ補完
- **TOP 会社概要セクション**: 電話番号 `090-8809-1147` をテーブルに追加（電話発信が最優先 CTA のため）。メールアドレスとともにクリッカブルリンク化。

### ナビゲーション修正
- **アンカー ID 追加**: `app/school/page.tsx` の「選ばれる理由」セクションに `id="reasons"`、`app/about/page.tsx` の「店舗実績」セクションに `id="achievements"` を追加。TOP ページからの内部リンク (`/school#reasons`, `/about#achievements`) が正しく遷移するように。

### 検証結果（問題なし）
- **絵文字**: ソースファイルに Unicode 絵文字なし
- **コントラスト**: 暗背景 (`bg-primary-800`, `bg-neutral-900`) セクションはすべて白系テキスト、明背景はすべて暗色テキスト
- **ヒーロー画像**: 全ページ (`/`, `/school`, `/about`, `/company`, `/contact`, `/blog`) に `ImagePlaceholder` (fill) が配置済み
- **事実データ**: 住所 `東京都荒川区西尾久7-1-10`、電話 `090-8809-1147`、メール `aqua.fresca007@gmail.com`、料金 `1組38万円`、期間 `5日間` すべて一致
- **テキスト情報量**: 講師紹介全文・口コミ3件（原文）・料金表全行・カリキュラム5日分・FAQ 7件・キャンセルポリシー全行が欠落なく保持
- **Header/Footer ナビ**: 全5ページ (`/school`, `/about`, `/company`, `/blog`, `/contact`) へのリンク完備