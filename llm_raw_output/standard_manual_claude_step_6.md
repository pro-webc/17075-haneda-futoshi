SSoT の全6データを取得完了。ヒアリング情報、サイト構成書、現代デザイン SSoT を統合してデザイン生成指示書を作成します。

---

# デザイン生成指示書

## コンセプト

- **aesthetic axis**: `organic` + `editorial`
  - `organic`: 丸みを帯びた UI、暖色 neutral、柔らかい曲線 — クライアント要望「丸みを帯びていてやわらかいデザイン」に直結
  - `editorial`: 代表の開業ストーリーを物語として構成する大胆なタイポグラフィ、asymmetric grid、generous negative space — 60歳未経験からの成功を editorial 品質で描く

- **brand moment**: 「ラーメン屋が教えたくない事を教える学校」。ヒーローは海老の頭を丁寧に処理する職人の手元を背景に、暖かい調理場の光が画面を満たす。来訪者が最初に感じるのは「ここには本物の経験と知識がある」という静かな確信。煽りではなく、craft の誠実さが信頼を生む。

- **visual metaphor**: 「海辺の職人工房」「出汁の透明感」「温かい手仕事」「砂浜と潮風」「伴走者の背中」

- **参照サイト**:
  - **Apple** (apple.com) — generous negative space と食品写真の見せ方。料理写真を hero-quality で配置し、余白で品格を担保する手法を取り入れる
  - **Notion** (notion.so) — warm color palette と soft card rhythm。rounded UI component の設計、柔らかい色調の card 配置リズムを基準とする
  - **NYT Cooking** (cooking.nytimes.com) — editorial な食のストーリーテリング。食材・調理工程を「読み物」として魅せるタイポと写真の関係を参考にする

- **dark_mode_fit**: **no** — 飲食 + 教育業態であり、クライアントが「明るいワイワイした雰囲気」を明示。ターゲット層（35-60歳のキャリアチェンジ検討者）にとっても明るい画面が読みやすく信頼感を高める。light scheme のみ実装する。

---

## 1. 配色 (Color)

### 1-A. 具体カラー

| トークン | HEX | OKLCH | 色名 / 根拠 |
|----------|------|-------|-------------|
| **メインカラー** | `#1B85A0` | `oklch(0.57 0.12 200)` | 海潮色 (ocean teal) — クライアント要望「魚貝ラーメンの店なので海のイメージ」を直接反映。corporate navy ではなく green 寄りの暖かい teal で「温もり + 海」を両立 |
| **ベースカラー** | `#FAF8F5` | `oklch(0.98 0.008 65)` | 温生成り (warm cream) — 「明るいワイワイした雰囲気」要望に応える暖色系 off-white。真っ白 (#FFF) ではなく紙のような温かみ |
| **アクセントカラー** | `#0F6B82` | `oklch(0.48 0.11 200)` | 深海色 (deep ocean teal) — メインカラーを 1 段深くした CTA 色。cream 背景上でコントラスト比 5.7:1 (AA 通過) |
| **基本本文カラー** | `#211D18` | `oklch(0.22 0.008 65)` | 温墨色 (warm charcoal) — 真黒 #000 ではなく H=65 の暖みを残した墨色。cream 背景上でコントラスト比 15.7:1 (AAA 通過) |
| **CTA カラー** | `#0F6B82` | `oklch(0.48 0.11 200)` | アクセントカラーと同一。白文字とのコントラスト比 6.0:1 (AA 通過) |

### 1-B. Semantic token

**Primary scale (H=200, ocean teal)**:

| step | OKLCH | HEX (近似) |
|------|-------|-------------|
| `primary-50` | `oklch(0.97 0.02 200)` | `#F0F8FA` |
| `primary-100` | `oklch(0.93 0.04 200)` | `#D1EEF4` |
| `primary-200` | `oklch(0.87 0.07 200)` | `#A3DCE8` |
| `primary-300` | `oklch(0.77 0.10 200)` | `#5ABDD0` |
| `primary-400` | `oklch(0.67 0.12 200)` | `#2FA0B8` |
| `primary-500` | `oklch(0.57 0.12 200)` | `#1B85A0` |
| `primary-600` | `oklch(0.48 0.11 200)` | `#0F6B82` |
| `primary-700` | `oklch(0.40 0.09 200)` | `#0B5568` |
| `primary-800` | `oklch(0.33 0.07 200)` | `#084150` |
| `primary-900` | `oklch(0.26 0.05 200)` | `#05303B` |
| `primary-950` | `oklch(0.18 0.03 200)` | `#032028` |

**Neutral scale (H=65, warm sandstone)**:

| step | OKLCH | HEX (近似) |
|------|-------|-------------|
| `neutral-50` | `oklch(0.98 0.008 65)` | `#FAF8F5` |
| `neutral-100` | `oklch(0.94 0.01 65)` | `#F2EEE8` |
| `neutral-200` | `oklch(0.89 0.012 65)` | `#E3DDD4` |
| `neutral-300` | `oklch(0.81 0.015 65)` | `#C9C1B4` |
| `neutral-400` | `oklch(0.69 0.015 65)` | `#A39A8C` |
| `neutral-500` | `oklch(0.58 0.015 65)` | `#7D7466` |
| `neutral-600` | `oklch(0.50 0.012 65)` | `#625A4E` |
| `neutral-700` | `oklch(0.43 0.01 65)` | `#4A443A` |
| `neutral-800` | `oklch(0.35 0.008 65)` | `#342F28` |
| `neutral-900` | `oklch(0.22 0.008 65)` | `#211D18` |
| `neutral-950` | `oklch(0.15 0.006 65)` | `#14120F` |

**light scheme semantic tokens**:

| token | 値 | 対応 scale |
|-------|----|-----------|
| `bg` | `oklch(0.98 0.008 65)` / `#FAF8F5` | neutral-50 |
| `bg-subtle` | `oklch(0.94 0.01 65)` / `#F2EEE8` | neutral-100 |
| `bg-elevated` | `oklch(1 0 0)` / `#FFFFFF` | white |
| `fg` | `oklch(0.22 0.008 65)` / `#211D18` | neutral-900 |
| `fg-muted` | `oklch(0.50 0.012 65)` / `#625A4E` | neutral-600 |
| `fg-subtle` | `oklch(0.58 0.015 65)` / `#7D7466` | neutral-500 |
| `border` | `oklch(0.89 0.012 65)` / `#E3DDD4` | neutral-200 |
| `border-strong` | `oklch(0.81 0.015 65)` / `#C9C1B4` | neutral-300 |
| `accent` | `oklch(0.48 0.11 200)` / `#0F6B82` | primary-600 |
| `accent-hover` | `oklch(0.40 0.09 200)` / `#0B5568` | primary-700 |
| `accent-fg` | `oklch(1 0 0)` / `#FFFFFF` | white |
| `ring` | `oklch(0.57 0.12 200 / 0.5)` | primary-500 at 50% |

**dark scheme**: not applicable (dark_mode_fit: no)

### 1-C. State color

| token | OKLCH | HEX (近似) | 用途 |
|-------|-------|-------------|------|
| `success` | `oklch(0.55 0.17 145)` | `#2D8A4E` | 送信完了 / 受付完了 |
| `warning` | `oklch(0.72 0.16 75)` | `#C49A2D` | 残席わずか / 注意事項 |
| `danger` | `oklch(0.58 0.22 25)` | `#C44D3A` | フォームエラー / 必須未入力 |
| `info` | `oklch(0.60 0.15 240)` | `#3A6EC4` | 補足情報 / 新着 |

### 1-D. 配色意図

- **コントラスト方針**: bg (`#FAF8F5`) × fg (`#211D18`) = 15.7:1 (AAA)。bg × fg-muted (`#625A4E`) = 6.4:1 (AA)。bg × accent (`#0F6B82`) = 5.7:1 (AA)。accent × accent-fg (#FFF) = 6.0:1 (AA)。全組み合わせ WCAG AA 以上を達成
- **心理効果**: ocean teal は「信頼」「清潔」「奥深さ」を喚起し、魚貝ラーメンの海の世界観を体現する。warm cream base は「温もり」「手作り」「安心感」を伝え、来訪者の緊張（人生を賭けた決断への不安）を和らげる。neutral が H=65 の暖色系であることで、海の色 (teal) と砂浜 (cream) の調和が生まれる
- **ブランドカラーの活かし方**: 「海のイメージ」という要望を corporate navy ではなく green 寄りの teal に解釈することで、anti-pattern の「コーポレート紺 + 赤」紋切りを回避。teal は食品業界で「新鮮さ」を想起させる色でもあり、魚貝の鮮度を暗示する

---

## 2. タイポグラフィ (Typography)

### 2-A. Font family

| 用途 | font-family | 根拠 |
|------|------------|------|
| **Display (hero h1)** | `'Outfit Variable', sans-serif` | geometric sans で端末がわずかに rounded。クライアント要望「丸みを帯びてやわらかい」にフォントレベルで応える。variable font (wght 100-900)。Google Fonts 対応 |
| **見出し (h2-h3)** | `'Outfit Variable', sans-serif` | display と統一し wght 600-700 で使用。ゴシック体要望に合致 |
| **本文** | `'Figtree Variable', sans-serif` | geometric sans で読みやすく温かい印象。Erik Kennedy 設計で UI/教育文脈に最適。variable font (wght 300-900)。Google Fonts 対応。Outfit との pair で微妙な contrast (Outfit はやや幅広、Figtree はやや狭い) |
| **和文** | `'Noto Sans JP Variable', sans-serif` | ゴシック体要望に合致。variable font で wght を柔軟制御。最も品質の高い日本語 sans |
| **mono** | 不使用 | 技術系コンテンツなし |

**font-family stack**:
```css
--font-display: 'Outfit Variable', 'Noto Sans JP Variable', sans-serif;
--font-body: 'Figtree Variable', 'Noto Sans JP Variable', sans-serif;
```

**禁忌**: Roboto / Arial / Helvetica 単独、毛筆風、Meiryo、MS Gothic

### 2-B. Fluid type scale

```css
:root {
  --step--2: clamp(0.75rem, 0.71rem + 0.18vw, 0.83rem);   /* caption-sm: 12-13px */
  --step--1: clamp(0.875rem, 0.83rem + 0.22vw, 0.96rem);  /* caption: 14-15px */
  --step-0:  clamp(1rem, 0.94rem + 0.27vw, 1.13rem);      /* body: 16-18px */
  --step-1:  clamp(1.125rem, 1.05rem + 0.36vw, 1.31rem);  /* body-lg: 18-21px */
  --step-2:  clamp(1.375rem, 1.25rem + 0.63vw, 1.75rem);  /* h3: 22-28px */
  --step-3:  clamp(1.75rem, 1.5rem + 1.25vw, 2.5rem);     /* h2: 28-40px */
  --step-4:  clamp(2.25rem, 1.8rem + 2.25vw, 3.75rem);    /* h1: 36-60px */
  --step-5:  clamp(3rem, 2.2rem + 4vw, 5.5rem);           /* display: 48-88px */
}
```

**Tailwind config 展開**:
```ts
fontSize: {
  xs:   'var(--step--2)',   // 12-13px
  sm:   'var(--step--1)',   // 14-15px
  base: 'var(--step-0)',    // 16-18px
  lg:   'var(--step-1)',    // 18-21px
  xl:   'var(--step-2)',    // 22-28px
  '2xl': 'var(--step-3)',   // 28-40px
  '3xl': 'var(--step-4)',   // 36-60px
  '4xl': 'var(--step-5)',   // 48-88px
}
```

### 2-C. Line-height / letter-spacing

| role | font | size token | line-height | letter-spacing | wght |
|------|------|-----------|-------------|---------------|------|
| display (hero h1) | Outfit | `--step-5` | 1.08 | -0.02em | 700-800 |
| h1 | Outfit | `--step-4` | 1.15 | -0.015em | 700 |
| h2 | Outfit | `--step-3` | 1.2 | -0.01em | 600 |
| h3 | Outfit | `--step-2` | 1.3 | -0.005em | 600 |
| h4 | Outfit | `--step-1` | 1.4 | 0 | 600 |
| body-lg | Figtree | `--step-1` | 1.7 | 0 | 400 |
| body | Figtree | `--step-0` | 1.75 | 0 | 400 |
| caption | Figtree | `--step--1` | 1.55 | 0.005em | 400 |

- 日本語本文は line-height 1.75 (欧文より広め、1.65-1.85 の範囲内)
- 見出しは 1.08-1.3 で tight に
- variable font の wght は中間値も可 (h2 で 620 等)

### 2-D. 日本語タイポ

**globals.css 必須設定**:
```css
h1, h2, h3, h4, h5, h6 {
  text-wrap: balance;
  word-break: auto-phrase;
  line-break: strict;
}
p, li, dd {
  text-wrap: pretty;
  word-break: auto-phrase;
  line-break: strict;
}
```

**保護対象** (`whitespace-nowrap` で泣き別れ防止):
- 固有名詞: 「西尾久さんご」「新ラーメン学校」「羽田太志」
- 数字+単位: 「38万円」「5日間」「4組」「100人」「60歳」「4年目」
- nav label: 全メニュー項目に `whitespace-nowrap`

**改行制御**: ヒーロータイトルは明示 `<br />` で意味の境界に改行を置く。particle (「を」「で」「が」「の」等) で行頭に泣き別れさせない

**絵文字**: 全面禁止。lucide-react の SVG アイコンで代替

---

## 3. レイアウト (Layout)

### 3-A. セクション構成

#### TOP ページ

```
- name: ヒーロー
  purpose: 「ラーメン屋が教えたくない事を教える学校」という核心を一撃で伝え、スクールへの興味を喚起する
  narrative_role: opening
  content_type: hero
  container: content(56rem) — テキスト部分のみ。背景は full-bleed
  background: 海老あたま調理風景.jpg を全幅背景画像として配置。画像上に oklch(0.15 0.01 200 / 0.55) の半透明ダークオーバーレイ + 下部からの gradient (transparent → oklch(0.12 0.01 200 / 0.7)) でテキスト可読性を確保
  height: min-h-[clamp(32rem,70dvh,50rem)]
  spacing: 下部余白 var(--space-section)
  content: H1「ラーメン屋が教えたくない事を<br />教える学校」+ subcopy「60歳・未経験からの開業で地域1番店。その全てを、5日間で伝える。」+ CTA「新ラーメン学校を見る」(primary button)
  rationale: サイト全体で最も重要な第一印象。「教えたくない事を教える」の逆説が好奇心を引く。職人の手仕事の写真が信頼感を即座に形成する
```

```
- name: 代表の想い (Why)
  purpose: なぜこのスクールが存在するのか、代表の原体験から使命を語り信頼の基盤を作る
  narrative_role: context
  content_type: editorial
  container: content(56rem)
  background: bg (#FAF8F5)
  spacing: var(--space-section)
  layout: asymmetric 2-column (text 55% / image 45%)。左に editorial テキスト (見出し + 2-3 段落)、右に代表または店舗の写真。PC のみ 2-column、SP は縦積み
  content: h2「失敗の原因は、すべて準備不足だった」+ 代表が60歳で未経験開業した経験、試行錯誤から得た確信、伴走者となる決意を 2-3 段落で。link →「代表紹介・想いを読む」
  rationale: hero の興味を「なぜ?」で深める。ストーリーが人格的信頼を形成する。editorial な asymmetric layout で量産 LP の左右 mirror 対称から離れる
```

```
- name: スクール概要 (What)
  purpose: 5日間集中カリキュラムの全体像を簡潔に伝え、「これは本格的だ」と理解させる
  narrative_role: detail
  content_type: visual-heavy
  container: wide(72rem)
  background: bg-subtle (#F2EEE8)
  spacing: var(--space-section)
  layout: h2 中央配置 + 3 card grid (auto-fit, minmax(18rem, 1fr))。各カードは「座学」「実技」「経営」の 3 柱を示す。カード内にチャーシュー丼.jpg / ひしこイワシ.jpg 等の写真を配置
  content: h2「5日間で、開業の全てを学ぶ」+ 3 枚の card (座学: マインド・事業計画・融資 / 実技: レシピ完全伝授・実作 / 経営: 原価計算・継続運営) + 補足テキスト「1組38万円・月1回開催・最大4組の少人数制」+ link →「カリキュラム詳細を見る」
  rationale: hero で興味、Why で信頼を得た後、具体的な「何を」で判断材料を提供。3 card は情報を整理する手段であり、anti-pattern の「3 カラム均等並び」ではなく、各カードの内容量で非均等にする
```

```
- name: 選ばれる理由 (How)
  purpose: 他のスクールや独学との差別化ポイントを明確にし、「ここしかない」という認識を作る
  narrative_role: evidence
  content_type: statement
  container: content(56rem)
  background: bg (#FAF8F5)
  spacing: var(--space-section)
  layout: h2 左寄せ + editorial な feature list。各項目は icon (lucide-react SVG) + h3 + 説明 2-3 行の縦積み。4 項目に絞る (最重要なものだけ)。均等 grid ではなく、1 列の縦リストで各項目に breathing room を持たせる
  content: h2「選ばれる理由」+ (1) 営業中店舗のレシピ完全伝授 (2) 素材から1杯を実作する実践型 (3) レシピだけでなく経営全体を教える (4) 秘密保持契約による信頼担保 + link →「詳しく見る」
  rationale: 4 項目に絞ることで各項目の印象を強くする。7 項目全部並べると均等並びの anti-pattern に陥る。詳細は新ラーメン学校ページに委ねる
```

```
- name: 実績 (社会的評価)
  purpose: 代表自身の成功実績を editorial に大きく見せ、カリキュラムの有効性を証明する
  narrative_role: evidence
  content_type: statement
  container: narrow(42rem)
  background: primary-50 (#F0F8FA) — 海のかすかな色味でアクセント
  spacing: var(--space-section)
  layout: 中央配置の single statement。「4年目で」は caption で上に、「Web評価地域1番店」を --step-4 の大きなタイポで 1 行。下に 1-2 行の補足
  content: caption「開業から4年目」+ h2 (大きく)「Web評価 地域1番店」+ body「飲食未経験・60歳で開業した代表自身が、このカリキュラムの有効性を証明しています。」
  rationale: 統計バッジ 3-4 個均等並びの anti-pattern を回避。最も重要な 1 指標を editorial に大きく見せる。primary-50 背景で視覚的にセクション境界を作り、機械的な白/グレー交互を避ける
```

```
- name: ブログ
  purpose: 代表の知見発信を見せ、専門性への信頼を深化させる
  narrative_role: detail
  content_type: editorial
  container: wide(72rem)
  background: bg (#FAF8F5)
  spacing: var(--space-section)
  layout: h2 左寄せ + 2-3 枚の article card を横並び (auto-fit, minmax(20rem, 1fr))。card は image + date + title + 抜粋 2 行。link →「すべての記事を見る」
  content: h2「代表のコラム」+ 最新 2-3 記事のカード
  rationale: ブログは secondary な情報。card rhythm で軽く見せ、詳細はブログページへ
```

```
- name: 会社概要
  purpose: 事業者としての信頼性を最低限担保する
  narrative_role: detail
  content_type: data
  container: content(56rem)
  background: bg-subtle (#F2EEE8)
  spacing: var(--space-section-sm)
  layout: h2 + compact な key-value list (grid: label 30% / value 70%)。table ではなく、label を fg-muted、value を fg で表示。必要最小限の項目 (屋号 / 代表者 / 所在地 / 設立)
  content: h2「会社概要」+ 4-5 項目の key-value + link →「詳しく見る」+ link →「アクセス」
  rationale: anti-pattern の「会社情報 table 羅列」を回避。必要最小限に絞り、詳細は会社概要ページへ
```

```
- name: お問い合わせ (CTA)
  purpose: 電話申込 (最優先) とフォーム問い合わせへの行動を促す
  narrative_role: action / closing
  content_type: form
  container: content(56rem)
  background: bg (#FAF8F5)
  spacing: var(--space-section) top / var(--space-section-sm) bottom (footer 前)
  layout: 中央配置。h2 + 電話 CTA (大きく、lucide-react <Phone /> アイコン付き) + 区切り線 + フォームへの secondary link
  content: h2「まずはお気軽にお電話ください」+ 電話番号 (5月開示前は「5月より受付開始」と表示) + タップ発信ボタン (primary, xl) + 「フォームでのお問い合わせはこちら」(secondary link)
  rationale: CTA を 1 つの明確な行動に集約。電話が最優先なので最大のボタンで配置。フォームは secondary。CTA 3 個以上の散乱 anti-pattern を回避
```

#### 新ラーメン学校ページ

```
- name: ページヒーロー
  purpose: スクールの核心メッセージを印象づける
  narrative_role: opening
  content_type: hero
  container: content(56rem)
  background: 調理風景 or 食材の写真 + dark overlay
  height: min-h-[clamp(24rem,50dvh,36rem)] — TOP hero より控えめ
  content: h1「新ラーメン学校」+ subcopy「営業中店舗のレシピ完全伝授。5日間で開業の全てを学ぶ。」

- name: あなたの不安に寄り添う
  purpose: ターゲットの課題・不安への共感 (お悩みセクション)
  narrative_role: context
  content_type: editorial
  container: narrow(42rem)
  background: bg
  layout: editorial な語り口で 2-3 個の不安を提示。赤 bubble ではなく、冷静な段落形式。各不安は h3 + 2 行の説明
  content: 「定年後の開業、何から始めればいいかわからない」「飲食未経験で本当にやっていけるのか」「退職金を失ったら人生設計が狂う」
  rationale: anti-pattern「お悩みありませんか? 赤 bubble 4-6 個」を回避。煽りではなく共感の editorial で 3 個に絞る

- name: 新ラーメン学校とは
  purpose: スクール全体像の説明
  narrative_role: detail
  content_type: editorial
  container: content(56rem)
  background: bg-subtle
  layout: h2 + editorial テキスト (2-3 段落) + 右 or 下に食材/調理写真

- name: 選ばれる理由
  purpose: 差別化ポイント詳述
  narrative_role: evidence
  content_type: statement
  container: content(56rem)
  background: bg
  layout: h2 + 7 項目を 2 グループに分けて掲載 (レシピ・実技系 / 経営・サポート系)。各項目は lucide-react アイコン + h3 + body 2 行

- name: カリキュラム詳細
  purpose: 5日間の具体内容を理解させる
  narrative_role: detail
  content_type: data
  container: content(56rem)
  background: bg-subtle
  layout: 5 日間を timeline / vertical stepper で表示。各日は日数 badge (rounded-full, primary-100 bg) + h3 (内容タイトル) + body (詳細)。均等 table ではなく、editorial な timeline

- name: 料金
  purpose: 価格を明確に提示し判断材料を与える
  narrative_role: detail
  content_type: data
  container: narrow(42rem)
  background: bg
  layout: 単一プランのみ (3 プラン比較 anti-pattern を回避)。中央に大きく「1組 38万円」(--step-4) + 含まれる内容リスト + 「夫婦でも1組扱い」の補足
  rationale: anti-pattern「料金 3 プラン + おすすめバッジ」を完全回避。単一プラン・明朗会計

- name: ご利用の流れ
  purpose: 申込から受講までの手順を可視化
  narrative_role: detail
  content_type: data
  container: content(56rem)
  background: bg-subtle
  layout: 4 step の horizontal stepper (PC) / vertical stepper (SP)。各 step は number (accent 色) + h3 + body 1 行

- name: 受講生の声
  purpose: 社会的証明
  narrative_role: evidence
  content_type: editorial
  container: content(56rem)
  background: bg
  layout: static list で 2-3 件。auto-play carousel 禁止。各件は引用テキスト + 属性 (年代・状況)。現時点では仮想定のため、掲載判断は後日
  rationale: anti-pattern「お客様の声 auto-play carousel」を回避

- name: よくある質問 (FAQ)
  purpose: 残存する疑問を解消
  narrative_role: detail
  content_type: data
  container: narrow(42rem)
  background: bg-subtle
  layout: accordion 形式、6 項目。カテゴリ分け不要 (6 個以下)
  rationale: anti-pattern「FAQ 10 個以上の無分類羅列」を回避。6 項目で十分

- name: お問い合わせ導線
  purpose: 電話申込への誘導
  narrative_role: action / closing
  content_type: form
  container: content(56rem)
  background: bg
  layout: TOP の CTA セクションと同じ構造
```

#### 代表紹介・想いページ

```
- name: 代表プロフィール
  purpose: 代表の人柄と基本情報を伝える
  narrative_role: opening
  content_type: editorial
  container: content(56rem)
  background: bg
  layout: asymmetric (写真 40% + テキスト 60%)。写真は rounded-2xl。名前・肩書き・経歴

- name: 開業ストーリー
  purpose: 60歳未経験からの挑戦を物語として描く
  narrative_role: context
  content_type: editorial
  container: narrow(42rem) — 長文 editorial
  background: bg-subtle
  layout: 見出し + 段落形式の物語。generous negative space で読みやすく

- name: 店舗の実績
  purpose: 4年目で地域1番店の成長軌跡を示す
  narrative_role: evidence
  content_type: visual-heavy
  container: content(56rem)
  background: bg
  layout: 店舗写真 + 実績テキスト

- name: スクール開校への想い
  purpose: 使命の表明
  narrative_role: context
  content_type: statement
  container: narrow(42rem)
  background: primary-50
  layout: 中央配置の editorial 引用形式

- name: お問い合わせ導線
  narrative_role: action / closing
```

#### 会社概要ページ

```
- name: 会社情報
  container: content(56rem)
  background: bg
  layout: editorial な key-value list。屋号/代表者/所在地/設立/電話/メール/事業内容

- name: アクセス
  container: wide(72rem)
  background: bg-subtle
  layout: Google Maps 埋め込み (rounded-2xl) + テキスト案内

- name: お問い合わせ導線
```

#### ブログページ

```
- name: 記事一覧
  container: wide(72rem)
  background: bg
  layout: card grid (auto-fit, minmax(20rem, 1fr))。サムネイル + date + title + 抜粋。ページネーション付き

- name: お問い合わせ導線
```

#### お問い合わせページ

```
- name: 電話での受講申込
  purpose: 最優先 CTA。電話番号 + 受付時間 + タップ発信
  container: content(56rem)
  background: bg
  layout: 中央配置。phone icon (lucide-react <Phone />) + 電話番号 (--step-4 大きく) + 受付時間 + tap-to-call button (primary, xl)

- name: 受付スケジュール
  purpose: 月別定員状況を表示
  container: content(56rem)
  background: bg-subtle
  layout: 月別の card or compact table。「残席あり / 残席わずか / 満席」を badge で表示 (success / warning / neutral-400)

- name: お問い合わせフォーム
  container: narrow(42rem)
  background: bg
  layout: label 上配置の form。氏名 / メール / 電話 / 内容 (textarea)。送信ボタンは primary
```

### 3-B. Hero セクション (TOP)

- **背景**: 海老あたま調理風景.jpg を `object-fit: cover` で全幅配置。画像が未確定の場合は `ImagePlaceholder` で Manus hook を残す
- **オーバーレイ**: `bg-gradient-to-t from-[oklch(0.12_0.01_200/0.7)] via-[oklch(0.15_0.01_200/0.5)] to-[oklch(0.15_0.01_200/0.35)]` — 下部ほど暗く、上部は写真の雰囲気を残す
- **高さ**: `min-h-[clamp(32rem,70dvh,50rem)]`
- **構成**: `flex flex-col items-center justify-center text-center gap-6 px-6`
  - H1: `--step-5` / Outfit 700 / white / `text-wrap: balance`
  - subcopy: `--step-1` / Figtree 400 / white/90% opacity / max-w-[36rem]
  - CTA: primary button xl / 「新ラーメン学校を見る」
- **テキスト shadow**: `text-shadow: 0 2px 12px oklch(0.1 0.01 200 / 0.3)` で可読性補強
- **禁忌**: 斜めクリップ / SVG 波 / bouncing scroll indicator / 統計バッジ

### 3-C. Container / max-width

```css
:root {
  --container-narrow:  42rem;  /* 672px: editorial 長文、FAQ、料金 */
  --container-content: 56rem;  /* 896px: 標準本文、feature list */
  --container-wide:    72rem;  /* 1152px: card grid、アクセスマップ */
  --container-full:    88rem;  /* 1408px: 使用しない (この案件では不要) */
}
```

セクションごとに container を選ぶ。全セクション同一幅は禁止。

### 3-D. Grid

- **card grid** (スクール概要、ブログ): `grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr)); gap: var(--space-gutter)`
- **feature list** (選ばれる理由): 単列の `flex flex-col gap-12` (editorial な縦リスト)
- **key-value** (会社概要): `grid-template-columns: 10rem 1fr; gap: 1rem 2rem`
- **asymmetric 2-col** (Why セクション): `grid-template-columns: 1.2fr 0.8fr; gap: var(--space-gutter)` (PC)、`grid-template-columns: 1fr` (SP)
- 12-col 固定を前提にしない。container query で折り返し制御

### 3-E. Asymmetry / 負の空間

- **Why セクション**: 55%/45% の asymmetric split (左テキスト / 右画像)。次のセクションと mirror にしない
- **実績セクション**: narrow container で中央に 1 つの statement を大きく。周囲の generous negative space が statement の重みを増す
- **左右 mirror 対称の交替は禁止**: セクション A「左テキスト右画像」→ B「右テキスト左画像」の反復はしない。各セクションは独立した layout を持つ
- section 間の背景切り替えは意図ある配置 (cream → warm gray → cream → teal tint → cream) で機械的交互にしない

---

## 4. モーション (Motion)

### 4-A. Duration / easing token

```css
:root {
  --duration-instant: 80ms;
  --duration-fast:    150ms;
  --duration-base:    250ms;
  --duration-slow:    400ms;
  --duration-slower:  600ms;
  --duration-hero:    900ms;

  --ease-out:      cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in:       cubic-bezier(0.7, 0, 0.84, 0);
  --ease-in-out:   cubic-bezier(0.83, 0, 0.17, 1);
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
}
```

### 4-B. Hero entry orchestration

```
1. 背景画像: opacity 0→1, duration-hero, ease-out
2. H1: translateY(16px)→0 + opacity 0→1, delay 150ms, duration-slower, ease-out
3. subcopy: translateY(12px)→0 + opacity 0→1, delay 300ms, duration-slower, ease-out
4. CTA button: scale(0.96)→1 + opacity 0→1, delay 500ms, duration-slow, ease-out
```

全体完走 500ms + 400ms = 900ms。ユーザー待機限界内。

### 4-C. Scroll reveal

- **IntersectionObserver**: threshold 0.15, rootMargin `0px 0px -10% 0px`
- **reveal animation**: `opacity 0→1` + `translateY(12px)→0` + `scale(0.97)→1`, duration-slow, ease-out
- **一度のみ発火**: `animation-fill-mode: both` + observer disconnect
- **stagger** (card grid): 80ms 間隔、全体 900ms 以内
- **Tailwind**: `motion-safe:animate-fade-up` のカスタムクラスを定義

### 4-D. Micro-interaction

| 要素 | hover | active | focus-visible |
|------|-------|--------|---------------|
| **button** | `translateY(-1px)` + shadow 強化, duration-fast | `scale(0.98)`, duration-instant | `ring-2 ring-offset-2 ring-[var(--ring)]` |
| **card** | `translateY(-3px)` + `shadow-md`, duration-base | — | ring (tabbable 時のみ) |
| **link** | 下線スライド (`background-size: 100% 2px` → `100% 2px`, background-position 左→右), duration-base | — | ring |
| **input** | — | — | `border-accent` + ring, duration-fast |
| **nav item** | `color: accent`, duration-fast | — | ring |

### 4-E. Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

必ず globals.css に含める。Tailwind `motion-safe:` / `motion-reduce:` も併用可。

**禁止**: auto-play carousel / bounce / pulse / 無限 rotate / 強 parallax / blink

---

## 5. コンポーネント決定 (Component)

### 5-A. Button

**variants**:
| variant | 背景 | テキスト | border | 用途 |
|---------|------|---------|--------|------|
| `primary` | accent (`#0F6B82`) | accent-fg (`#FFF`) | none | CTA、最重要アクション |
| `secondary` | transparent | accent (`#0F6B82`) | accent (`#0F6B82`) 1px | 副次アクション |
| `ghost` | transparent | fg (`#211D18`) | none | ナビ内、軽いアクション |
| `link` | transparent | accent | none (hover で下線) | インライン遷移 |

**size**:
| size | height | padding-x | font-size | 用途 |
|------|--------|-----------|-----------|------|
| `sm` | h-8 (2rem) | px-3 | --step--1 | コンパクト |
| `md` | h-10 (2.5rem) | px-5 | --step-0 | 標準 |
| `lg` | h-12 (3rem) | px-6 | --step-0 | セクション内 CTA |
| `xl` | h-14 (3.5rem) | px-8 | --step-1 | hero CTA / 電話 CTA |

**共通**: `rounded-xl` (12px) / font-weight 600 / transition duration-fast
**状態**: idle → hover (translateY -1px, shadow) → active (scale 0.98) → focus-visible (ring) → disabled (opacity 0.5, cursor-not-allowed) → loading (spinner 左に並置、ラベル残す)

### 5-B. Card

**variants**:
| variant | 背景 | border | shadow | 用途 |
|---------|------|--------|--------|------|
| `elevated` | bg-elevated (`#FFF`) | none | `shadow-sm` | ブログカード、カリキュラム |
| `outlined` | bg-elevated | border (`#E3DDD4`) | none | FAQ、key-value |
| `filled` | bg-subtle (`#F2EEE8`) | none | none | 特徴カード |
| `interactive` | bg-elevated | none | `shadow-sm` → hover `shadow-md` | クリック可能カード |

**共通**: `rounded-2xl` (16px) / `overflow-hidden` (画像用) / padding `p-6` (内容部)
**画像**: `rounded-t-2xl` or 上部全幅。`aspect-ratio: 16/10` を標準
**shadow scale**: `shadow-sm` を基本、hover で `shadow-md` まで。`shadow-2xl` 乱発禁止

### 5-C. Navigation

- **pattern**: minimal sticky — logo 左 + menu 中央 + CTA 右。scroll 時に `backdrop-blur-lg` + `bg-elevated/80` で固定
- **logo**: logo_color_ol (2).jpg を使用。高さ 36-40px
- **menu items**: 「新ラーメン学校」「代表紹介」「会社概要」「ブログ」(4 項目、全て日本語、全 `whitespace-nowrap`)
- **CTA**: 「お問い合わせ」(primary button, sm)
- **mobile** (< 768px): hamburger icon → slide-in panel。focus trap + Esc で閉じる
- **skip link**: `<a href="#main" class="sr-only focus:not-sr-only ...">本文へスキップ</a>` を先頭に
- **英語装飾ラベル禁止**: `SERVICE` / `ABOUT` 等は使わない

### 5-D. Form (お問い合わせページ)

- **style**: default — `border border-[var(--border)]` + `bg-elevated` + `rounded-lg`
- **label**: 上配置、`<label htmlFor>` 必須、font-weight 500、`--step--1`
- **input height**: h-11 (2.75rem)、padding px-4
- **textarea**: min-h-[8rem]、resize-y
- **validation**: blur 後に inline validation。IME composing 中は検証しない
- **error**: `border-danger` + inline message `text-danger --step--1` + `aria-describedby`
- **submit**: primary button lg、「送信する」

**丸み統一 (rounded token)**:
| 要素 | radius | Tailwind |
|------|--------|----------|
| button | 12px | `rounded-xl` |
| card | 16px | `rounded-2xl` |
| image | 16px | `rounded-2xl` |
| input | 8px | `rounded-lg` |
| badge / tag | 9999px | `rounded-full` |
| section 背景 | 0 | full-bleed は丸めない |
| nav blur bar | 0 | full-width は丸めない |

---

## 6. Anti-pattern 回避宣言

| # | 回避する型 | 代替として採用する型 |
|---|-----------|-------------------|
| 1 | ❌ hero 下端の斜めクリップ / SVG 波装飾 | ✅ hero と次セクションの境界は背景色の自然な切り替え (image hero → cream section) で処理。装飾なし |
| 2 | ❌ 統計バッジ 3-4 個均等並び + 長文ラベル (「4年目の実績」「38万円」「5日間」を均等 badge に) | ✅ 「Web評価地域1番店」を 1 つだけ --step-4 で editorial に大きく表示。他の数値は本文中に自然に統合 |
| 3 | ❌ 「お悩みありませんか?」赤文字 bubble 4-6 個均等並び | ✅ 新ラーメン学校ページで 3 個の不安を editorial な段落形式で冷静に提示。赤い bubble / 煽り調は使わない |
| 4 | ❌ オレンジ CTA + 紺見出し + 白ベースの紋切り配色 | ✅ ocean teal accent (#0F6B82) + warm charcoal 見出し (#211D18) + warm cream ベース (#FAF8F5)。業界固有の海イメージから導出した独自配色 |
| 5 | ❌ お客様の声 auto-play carousel | ✅ 受講生の声は static list で 2-3 件を editorial 表示。自動再生なし |
| 6 | ❌ 料金 3 プラン + 「おすすめ」バッジ比較表 | ✅ 単一プラン (1組38万円) を中央に大きく明示。比較表不要 |
| 7 | ❌ 英語装飾サブタイトル (`SERVICE` / `ABOUT` / `CURRICULUM`) | ✅ 全見出しを日本語のみで構成。英語ラベル装飾は入れない |
| 8 | ❌ 見出し下の手書き波線 / 黄色マーカー | ✅ タイポの wght / size / spacing で階層を構成。装飾的下線や色付きマーカーは使わない |
| 9 | ❌ 左右 mirror 対称のセクション交替 (左画像→右画像→左画像) | ✅ 各セクションが独立した layout を持つ。Why は asymmetric 2-col、What は card grid、How は縦リスト、実績は centered statement |
| 10 | ❌ 絵文字混入 (`🎯` `📞` `✨` 等) | ✅ lucide-react の SVG アイコン (`<Phone />`, `<ChefHat />`, `<BookOpen />`, `<Shield />` 等) で代替 |
| 11 | ❌ hero 750px / section 余白 100px の固定値 | ✅ hero: `clamp(32rem,70dvh,50rem)`、section 余白: rhythm token `var(--space-section)` = `clamp(5rem,10vw,10rem)` |
| 12 | ❌ max-width 1200px 一律固定 | ✅ セクションごとに narrow(42rem) / content(56rem) / wide(72rem) を選択 |

---

## 7. Dark mode 設計

この案件では **light scheme のみを実装する** (dark 適性なし)。

理由: 飲食 + 教育業態。クライアントが「明るいワイワイした雰囲気」を明示。ターゲット層 (35-60歳) にとって明るい画面が最も読みやすく信頼感を与える。refine agent はこの判断を尊重し、dark mode 未実装を減点しない。

---

## 補足: 画像配置ガイド

クライアント提供画像の推奨配置:

| 画像 | 推奨配置 | 用途 |
|------|---------|------|
| 海老あたま調理風景.jpg | TOP ヒーロー背景 | 職人の手仕事 = ブランドの第一印象 |
| チャーシュー丼.jpg | スクール概要 (What) セクション card / 新ラーメン学校ページ | 完成品の魅力を伝える |
| ひしこイワシ＿イメージ②.jpg | スクール概要 card / 新ラーメン学校ページ 素材セクション | 素材へのこだわりを示す |
| logo_color_ol (2).jpg | ヘッダー / フッター | ブランドロゴ |
| logo_black_ol (1).jpg | favicon / OGP fallback | モノクロ用途 |
| インスタマーク.JPG | フッター SNS リンク | Instagram へのリンクアイコン |
| IMG_2942 〜 IMG_4221 (店舗/料理写真群) | 代表紹介ページ / 新ラーメン学校ページ / ブログ記事サムネイル | 店舗の雰囲気、料理の品質、実際の風景 |

**ヒーロー画像原則**: TOP hero は必ず 海老あたま調理風景.jpg を背景画像として配置。画像が差し替え候補の場合は `ImagePlaceholder` component でフックを残す。

---

## 補足: 受付開始前の暫定表示

電話番号は 5月に開示予定。それまでの期間は:
- 電話 CTA ボタンの代わりに「5月より電話受付を開始します」のテキスト + 「フォームで事前お問い合わせ」の secondary button を表示
- CTA セクションの h2 は「受付開始までもうしばらくお待ちください」に差し替え
- 電話番号開示後に h2 + ボタンを切り替える (CMS or 環境変数で制御)

---

## 補足: CSS 変数まとめ (globals.css に定義)

```css
:root {
  /* Color */
  --color-bg: oklch(0.98 0.008 65);
  --color-bg-subtle: oklch(0.94 0.01 65);
  --color-bg-elevated: oklch(1 0 0);
  --color-fg: oklch(0.22 0.008 65);
  --color-fg-muted: oklch(0.50 0.012 65);
  --color-fg-subtle: oklch(0.58 0.015 65);
  --color-border: oklch(0.89 0.012 65);
  --color-border-strong: oklch(0.81 0.015 65);
  --color-accent: oklch(0.48 0.11 200);
  --color-accent-hover: oklch(0.40 0.09 200);
  --color-accent-fg: oklch(1 0 0);
  --color-ring: oklch(0.57 0.12 200 / 0.5);

  /* Typography */
  --font-display: 'Outfit Variable', 'Noto Sans JP Variable', sans-serif;
  --font-body: 'Figtree Variable', 'Noto Sans JP Variable', sans-serif;
  --step--2: clamp(0.75rem, 0.71rem + 0.18vw, 0.83rem);
  --step--1: clamp(0.875rem, 0.83rem + 0.22vw, 0.96rem);
  --step-0:  clamp(1rem, 0.94rem + 0.27vw, 1.13rem);
  --step-1:  clamp(1.125rem, 1.05rem + 0.36vw, 1.31rem);
  --step-2:  clamp(1.375rem, 1.25rem + 0.63vw, 1.75rem);
  --step-3:  clamp(1.75rem, 1.5rem + 1.25vw, 2.5rem);
  --step-4:  clamp(2.25rem, 1.8rem + 2.25vw, 3.75rem);
  --step-5:  clamp(3rem, 2.2rem + 4vw, 5.5rem);

  /* Spacing */
  --space-section-sm: clamp(3rem, 6vw, 5rem);
  --space-section:    clamp(5rem, 10vw, 10rem);
  --space-section-lg: clamp(8rem, 14vw, 14rem);
  --space-inline:     clamp(1rem, 3vw, 2rem);
  --space-gutter:     clamp(1.5rem, 4vw, 3rem);

  /* Container */
  --container-narrow:  42rem;
  --container-content: 56rem;
  --container-wide:    72rem;

  /* Motion */
  --duration-instant: 80ms;
  --duration-fast:    150ms;
  --duration-base:    250ms;
  --duration-slow:    400ms;
  --duration-slower:  600ms;
  --duration-hero:    900ms;
  --ease-out:      cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in:       cubic-bezier(0.7, 0, 0.84, 0);
  --ease-in-out:   cubic-bezier(0.83, 0, 0.17, 1);
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
}

/* 日本語タイポグラフィ最適化 */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display);
  text-wrap: balance;
  word-break: auto-phrase;
  line-break: strict;
}
p, li, dd {
  font-family: var(--font-body);
  text-wrap: pretty;
  word-break: auto-phrase;
  line-break: strict;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```