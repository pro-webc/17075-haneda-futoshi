import Link from "next/link";
import { Quote, Phone, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import ContactCtaSection from "@/components/ContactCtaSection";

/* ---------- data ---------- */

const credentials = [
  "食品衛生責任者",
  "2022年1月: 飲食業完全未経験から「西尾久さんご」を開業",
  "開業4年目: Web評価・地域1番店を獲得",
  "看板メニュー: 魚貝系ラーメン（素材の選定から仕込みまで代表が一貫して手がける）",
  "新ラーメン学校を開校し、開業希望者への全レシピ伝授・経営指導を開始",
];

const timelineEntries = [
  {
    year: "2021",
    title: "定年退職 \u2014 「何もない」からのスタート",
    imageAlt: "店舗外観 - 原点の風景",
    paragraphs: [
      "2021年の春、羽田太志は60歳の定年退職を迎えました。長年勤めた会社を離れ、退職金を手にしたその日、頭に浮かんだのは「自分の手でラーメン屋をやりたい」という、何年も温め続けてきた夢でした。しかし、飲食業の経験はゼロ。調理師免許もなければ、業務用の厨房に立ったこともありません。周囲に打ち明けると「この歳で飲食は無謀だ」と止められることの方が多く、背中を押してくれる人はほとんどいませんでした。それでも「やらずに後悔するよりも、やって学ぶ方がいい」と腹をくくり、準備を始めました。",
    ],
  },
  {
    year: "2021-22",
    title: "準備期間 \u2014 手探りの1年間",
    imageAlt: "食材 - 試行錯誤の準備期間を象徴するビジュアル",
    paragraphs: [
      "開業準備は、すべてが手探りでした。まずラーメンの基本を学ぼうと大手スクールに問い合わせましたが、受講料が高額な割に内容は基礎的な製法の座学と大人数での実技が中心で、「実際にお客様に出しているレシピ」を教えてくれるスクールは見つかりませんでした。独学でスープの試作を繰り返しましたが、プロの味には程遠い仕上がりに何度も心が折れかけました。",
      "物件探しにも苦労しました。飲食店の居抜き物件は競争が激しく、未経験者には貸してもらえないケースも少なくありません。不動産業者に事情を説明し、何十件も内見を重ね、ようやく東京都荒川区西尾久の一角に小さな物件を見つけました。立地は大通りから一本入った住宅街の中。人通りは決して多くありませんが、「味で勝負すればお客様は来てくれる」という信念を持ち、契約を決めました。",
      "事業計画書の作成と融資の申請も大きな壁でした。日本政策金融公庫に申請書類を提出しましたが、最初の面談では「飲食業の経験がないのに大丈夫か」と厳しい質問を受けました。事業の見通しを数字で説明できるようになるまで計画書を何度も書き直し、最終的に融資の承認を得ることができました。この経験が、後に新ラーメン学校のカリキュラムに「事業計画・融資」の日程を組み込む直接のきっかけになっています。",
    ],
  },
  {
    year: "2022",
    title: "開業 \u2014 1日10杯以下の日々",
    imageAlt: "店内風景 - 開業初期の静かな店内",
    paragraphs: [
      "2022年1月、ラーメン店「西尾久さんご」がオープンしました。しかし、現実は甘くありませんでした。開業直後は看板メニューの認知度もなく、近隣住民にも存在が知られておらず、1日の来客が10人に満たない日が続きました。売上がほとんど立たない中でも、毎日朝5時から仕込みを始め、スープの改良を一日も休まず続けました。「今日も誰も来なかったらどうしよう」という不安を抱えながら、それでもカウンターの向こうで一杯ずつ丁寧に作り続ける日々。この時期の経験が、新ラーメン学校で教えるマインドセットの根幹を形作っています。",
      "転機は、開業から半年ほど経った頃に訪れました。独自に研究を重ねた魚貝系スープの味が口コミで少しずつ広がり始め、遠方からわざわざ足を運んでくれるお客様が現れるようになりました。Googleビジネスプロフィールのレビューも徐々に増え、評価の星が上がっていくにつれて来客数が安定していきました。「何も宣伝しなくても、一杯の質を上げ続ければお客様は来てくれる」。この確信は、日々の仕込みに一切の妥協を許さなかった積み重ねの結果でした。",
    ],
  },
  {
    year: "2025",
    title: "地域No.1 \u2014 4年目の達成",
    imageAlt: "看板メニュー 魚貝系ラーメン完成品",
    paragraphs: [
      "開業4年目にして、Web評価で地域の1番店を獲得しました。飲食業の経験ゼロ、60歳からの出発で得たこの結果は、羽田自身にとっても「やればできる」という証明になりました。しかし同時に、「自分は幸運だった。でも、もっと効率的に学べる環境があれば、もっと多くの人が同じ場所に辿り着けるはずだ」という思いが強くなりました。これが新ラーメン学校を開校する最終的な決断につながっています。",
    ],
  },
];

const storeRows = [
  {
    label: "開業",
    value:
      "2022年1月・代表60歳・飲食業完全未経験からスタート",
  },
  {
    label: "達成",
    value: "開業4年目でWeb評価・地域1番店を獲得",
  },
  { label: "看板メニュー", value: "魚貝系ラーメン" },
  {
    label: "特徴",
    value:
      "素材の選定から仕込み・調理・盛り付けまで代表が一貫して手がける",
  },
  { label: "仕込み開始", value: "毎日朝5時" },
  {
    label: "所在地",
    value: "東京都荒川区西尾久7-1-10",
  },
  {
    label: "営業時間",
    value:
      "11:00〜15:00 / 17:00〜21:00（定休日: 火曜日）",
  },
];

/* ---------- page ---------- */

export default function AboutPage() {
  return (
    <>
      {/* ─── 1. Hero ─── */}
      <PageHero
        title="代表紹介・想い"
        subtitle="飲食業の経験ゼロ、60歳からの挑戦。すべての原点と、新ラーメン学校に込めた覚悟を語ります。"
        location="東京都荒川区西尾久"
        breadcrumbs={[
          { label: "TOP", href: "/" },
          { label: "代表紹介・想い" },
        ]}
        imageAlt="代表紹介 - 羽田太志 厨房内ポートレート"
      />

      {/* ─── 2. 代表プロフィール ─── */}
      <section
        className="bg-gradient-to-b from-primary-50 to-white"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              代表プロフィール
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              新ラーメン学校の全カリキュラムを自ら直接指導する代表・
              <span className="whitespace-nowrap">羽田太志</span>
              の経歴と人物像をご紹介します。
            </p>
          </ScrollReveal>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[0.4fr_0.6fr]">
            <ScrollReveal>
              <ImagePlaceholder
                alt="代表 羽田太志 ポートレート - 調理着姿で穏やかな表情"
                className="aspect-[3/4] w-full rounded-2xl object-cover shadow-lg"
                width={400}
                height={533}
              />
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <p className="text-sm font-semibold tracking-wider text-primary-600">
                代表
              </p>
              <h3 className="mt-1 text-2xl font-bold text-neutral-900">
                <span className="whitespace-nowrap">羽田太志</span>
                <span className="ml-2 text-base font-normal text-neutral-500">
                  はねだ ふとし
                </span>
              </h3>
              <p className="mt-1 text-base text-neutral-500">
                <span className="whitespace-nowrap">西尾久さんご</span> 代表 /{" "}
                <span className="whitespace-nowrap">新ラーメン学校</span> 主宰
              </p>

              <div className="mt-6 space-y-5 text-base leading-[1.85] text-neutral-700">
                <p>
                  <span className="whitespace-nowrap">羽田太志</span>
                  は長年にわたり会社員として勤務し、定年退職の日を迎えました。
                  <span className="whitespace-nowrap">60歳</span>
                  という節目で人生を振り返ったとき、「残りの人生を誰かに雇われるのではなく、自分の手で何かを作り上げたい」という思いが湧き上がりました。飲食業の経験はゼロ。ラーメンの作り方はもちろん、包丁の正しい持ち方すら自信がない状態からのスタートでした。
                </p>
                <p>
                  「なぜラーメンだったのか」と聞かれることがあります。答えはシンプルで、ラーメンが好きだったからです。全国のラーメン店を食べ歩く中で、「自分の理想の一杯」への想像が膨らみ続けていました。定年を迎えたとき、その想像を形にする決心がつきました。
                </p>
                <p>
                  開業準備には約<span className="whitespace-nowrap">1年</span>
                  をかけました。インターネットで情報を集め、製麺所に飛び込みで相談し、業務用食材の仕入れ先を一から探し、保健所への届出書類を何度も書き直しました。この間、最も痛感したのは「開業のリアルを教えてくれる人がどこにもいない」ということです。大手スクールに問い合わせてみても、基礎的な製法を大人数で学ぶ形式ばかりで、実際に営業している店のレシピを教えてくれるところは見つかりませんでした。事業計画書の書き方や融資の申請方法も手探りで、銀行の窓口で何度も突き返された経験があります。
                </p>
                <p>
                  <span className="whitespace-nowrap">2022年1月</span>
                  、東京都荒川区西尾久にラーメン店「
                  <span className="whitespace-nowrap">西尾久さんご</span>
                  」を開業しました。開業直後は来客が少なく、
                  <span className="whitespace-nowrap">1日10杯</span>
                  にも満たない日もありました。それでも毎日スープの研究と改良を繰り返し、一杯一杯を丁寧に作り続けました。独自に開発した魚貝系スープは、厳選した煮干しや節類から時間をかけて丁寧に引いた出汁をベースに、タレの配合を何百回と調整して完成させたものです。その積み重ねが口コミで広がり、地元の常連客が徐々に増え、開業
                  <span className="whitespace-nowrap">4年目</span>
                  にしてWeb評価で
                  <span className="whitespace-nowrap">地域1番店</span>
                  を獲得するまでに成長しました。
                </p>
              </div>

              {/* Credentials */}
              <div className="mt-8">
                <h4 className="text-sm font-semibold tracking-wider text-neutral-500">
                  資格・実績
                </h4>
                <ul className="mt-3 space-y-1.5 text-sm text-neutral-600">
                  {credentials.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 3. 開業ストーリー ─── */}
      <section
        className="bg-white"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              開業ストーリー \u2014{" "}
              <span className="whitespace-nowrap">60歳</span>
              、未経験からの挑戦
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              飲食業の経験ゼロ、
              <span className="whitespace-nowrap">60歳</span>
              からラーメン店を開き、
              <span className="whitespace-nowrap">地域No.1</span>
              の評価を得るまでの道のりを、代表本人の言葉でお伝えします。
            </p>
          </ScrollReveal>

          {/* Desktop zigzag timeline */}
          <div className="mt-12 hidden lg:block">
            <div className="relative">
              {/* Center line */}
              <div className="absolute bottom-0 left-1/2 top-0 w-0.5 -translate-x-px bg-primary-300" />

              <div className="space-y-20">
                {timelineEntries.map((entry, i) => {
                  const isLeft = i % 2 === 0;
                  return (
                    <ScrollReveal key={i} delay={i * 60}>
                      <div className="relative">
                        {/* Center node */}
                        <div className="absolute left-1/2 top-2 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-primary-600 ring-4 ring-white" />

                        <div className="grid grid-cols-2 gap-16">
                          {isLeft ? (
                            <>
                              {/* Text on left */}
                              <div className="pr-12 text-right">
                                <p className="text-xs font-semibold tracking-wider text-primary-500">
                                  {entry.year}
                                </p>
                                <h3 className="mt-1 text-lg font-bold text-neutral-900">
                                  {entry.title}
                                </h3>
                                <div className="mt-3 space-y-3 text-sm leading-[1.85] text-neutral-700">
                                  {entry.paragraphs.map((p, pi) => (
                                    <p key={pi}>{p}</p>
                                  ))}
                                </div>
                              </div>
                              {/* Image on right */}
                              <div className="pl-12">
                                <ImagePlaceholder
                                  alt={entry.imageAlt}
                                  className="aspect-[7/5] w-full max-w-[280px] rounded-xl object-cover shadow-sm"
                                  width={280}
                                  height={200}
                                />
                              </div>
                            </>
                          ) : (
                            <>
                              {/* Image on left */}
                              <div className="flex justify-end pr-12">
                                <ImagePlaceholder
                                  alt={entry.imageAlt}
                                  className="aspect-[7/5] w-full max-w-[280px] rounded-xl object-cover shadow-sm"
                                  width={280}
                                  height={200}
                                />
                              </div>
                              {/* Text on right */}
                              <div className="pl-12">
                                <p className="text-xs font-semibold tracking-wider text-primary-500">
                                  {entry.year}
                                </p>
                                <h3 className="mt-1 text-lg font-bold text-neutral-900">
                                  {entry.title}
                                </h3>
                                <div className="mt-3 space-y-3 text-sm leading-[1.85] text-neutral-700">
                                  {entry.paragraphs.map((p, pi) => (
                                    <p key={pi}>{p}</p>
                                  ))}
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile timeline */}
          <div className="mt-10 lg:hidden">
            <div className="relative border-l-2 border-primary-300 pl-8">
              {timelineEntries.map((entry, i) => (
                <ScrollReveal
                  key={i}
                  delay={i * 60}
                  className="relative pb-12 last:pb-0"
                >
                  {/* Node */}
                  <div className="absolute -left-[25px] top-1 h-4 w-4 rounded-full bg-primary-600 ring-4 ring-white" />

                  <p className="text-xs font-semibold tracking-wider text-primary-500">
                    {entry.year}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-neutral-900">
                    {entry.title}
                  </h3>
                  <div className="mt-3 space-y-3 text-base leading-[1.85] text-neutral-700">
                    {entry.paragraphs.map((p, pi) => (
                      <p key={pi}>{p}</p>
                    ))}
                  </div>
                  <ImagePlaceholder
                    alt={entry.imageAlt}
                    className="mt-4 aspect-[7/5] w-full rounded-xl object-cover shadow-sm"
                    width={400}
                    height={286}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. 新ラーメン学校を開く理由 ─── */}
      <section
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <div className="grid items-start gap-12 lg:grid-cols-[0.6fr_0.4fr]">
            <ScrollReveal>
              <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                新ラーメン学校を開く理由
              </h2>
              <p className="mt-3 text-base leading-relaxed text-primary-700">
                なぜ、営業中の店舗のレシピを公開してまでラーメン学校を開くのか。その決断に至った理由を率直に語ります。
              </p>

              <div className="mt-6 space-y-5 text-base leading-[1.85] text-neutral-700">
                <p>
                  「営業中の店のレシピを教えるなんて、正気か」。新ラーメン学校の構想を周囲に話したとき、最初に返ってきた言葉です。ラーメン業界において、自分の店のレシピは最大の企業秘密です。それを受講生に完全に公開するというのは、確かに常識外れの選択でした。
                </p>
                <p>
                  それでもこの決断に至ったのは、自分自身が開業前に経験した苦労があったからです。「本物のレシピ」を教えてくれる場所はどこにもありませんでした。大手スクールが教えるのは汎用的な基礎レシピであり、それをそのまま店で出しても他店との差別化にはなりません。自分は独学で何百回もスープの試作を繰り返し、
                  <span className="whitespace-nowrap">4年</span>
                  かけてようやく
                  <span className="whitespace-nowrap">地域No.1</span>
                  の評価を得るレシピに辿り着きましたが、同じ時間と労力を開業希望者全員に求めるのは酷です。
                </p>
                <p>
                  もうひとつの理由は、「退職金の半分を失ってしまう人を減らしたい」という思いです。ラーメン店の開業を志す人の多くは、退職金や長年の貯蓄を元手にしています。しかし十分な準備がないまま開業に踏み切り、数年で廃業してしまうケースは決して珍しくありません。準備不足が原因で失敗する人を、自分が持っている知識と経験で一人でも救えるなら、レシピを公開することの価値は計り知れないと考えました。
                </p>
                <p>
                  レシピを公開したからといって、「
                  <span className="whitespace-nowrap">西尾久さんご</span>
                  」の経営に悪影響が出るとは考えていません。同じレシピで同じ味が出せるようになっても、立地も客層もオペレーションも一つひとつ異なる以上、受講生の店は受講生の店として独自の価値を持ちます。それよりも、自分のレシピを出発点にして各地に質の高いラーメン店が生まれることの方が、ラーメン業界全体にとって遥かに良い結果をもたらすと確信しています。
                </p>
              </div>

              {/* Quote block */}
              <div className="mt-8 rounded-2xl bg-primary-50 p-6">
                <Quote
                  className="h-8 w-8 text-primary-300"
                  aria-hidden="true"
                />
                <p className="mt-3 text-xl font-bold leading-relaxed text-neutral-900">
                  「出し惜しみはしない。本気で来る人には、本気で返す。」
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <ImagePlaceholder
                alt="代表 羽田太志 - 厨房で真剣にスープを味見する姿"
                className="aspect-[3/4] w-full rounded-2xl object-cover shadow-md"
                width={480}
                height={640}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 5. 店舗「西尾久さんご」の実績 ─── */}
      <section
        id="achievements"
        className="bg-white"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-center text-2xl font-bold tracking-tight text-neutral-900">
              店舗「<span className="whitespace-nowrap">西尾久さんご</span>
              」の実績
            </h2>
            <p className="mx-auto mt-3 max-w-[40rem] text-center text-base leading-relaxed text-neutral-600">
              新ラーメン学校のカリキュラムは、代表自身が未経験から
              <span className="whitespace-nowrap">地域No.1</span>
              の店をつくり上げた実体験をもとに構築されています。ここでは「
              <span className="whitespace-nowrap">西尾久さんご</span>
              」の成り立ちと実績をお伝えします。
            </p>
          </ScrollReveal>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_0.4fr]">
            <ScrollReveal>
              <div className="space-y-5 text-base leading-[1.85] text-neutral-700">
                <p>
                  ラーメン店「
                  <span className="whitespace-nowrap">西尾久さんご</span>
                  」は、
                  <span className="whitespace-nowrap">2022年1月</span>
                  に東京都荒川区西尾久で開業した魚貝系ラーメン専門の個人店です。代表の
                  <span className="whitespace-nowrap">羽田太志</span>
                  が素材の選定から仕込み、調理、盛り付けまでのすべてを一貫して手がけています。カウンター席のみの小さな店舗ですが、一杯一杯に妥協を許さない丁寧な仕事が評判を呼び、開業から着実にファンを増やしてきました。
                </p>
                <p>
                  看板メニューの魚貝系ラーメンは、厳選した煮干しと節類をベースに、素材ごとの特性に合わせた温度と時間で出汁を引き、独自に調合したタレと合わせて仕上げるスープが特徴です。麺は複数の製麺所の製品を比較検討した上で、スープとの相性が最も良いものを選定しています。チャーシュー、味玉、メンマなどの具材もすべて自家製で、仕込みは毎日朝
                  <span className="whitespace-nowrap">5時</span>
                  から始まります。
                </p>
                <p>
                  開業<span className="whitespace-nowrap">4年目</span>
                  にしてWeb評価で地域の
                  <span className="whitespace-nowrap">1番店</span>
                  を獲得。この実績は、飲食業未経験の
                  <span className="whitespace-nowrap">60歳</span>
                  が開業して
                  <span className="whitespace-nowrap">4年</span>
                  で到達できることの証明であると同時に、新ラーメン学校で教えるレシピと経営ノウハウが「実際に結果を出している本物」であることの何よりの裏付けです。新ラーメン学校の受講生は、この「
                  <span className="whitespace-nowrap">西尾久さんご</span>
                  」の店舗内で、実際にお客様に提供しているのと同じ厨房・同じ設備・同じ素材を使ってラーメンを作ります。
                </p>
              </div>
            </ScrollReveal>

            {/* Side images */}
            <div className="space-y-4">
              <ScrollReveal delay={60}>
                <ImagePlaceholder
                  alt="西尾久さんご 店舗外観"
                  className="aspect-[16/10] w-full rounded-2xl object-cover shadow-sm"
                  width={400}
                  height={250}
                />
              </ScrollReveal>
              <ScrollReveal delay={120}>
                <ImagePlaceholder
                  alt="西尾久さんご 店内カウンター"
                  className="aspect-[16/10] w-full rounded-2xl object-cover shadow-sm"
                  width={400}
                  height={250}
                />
              </ScrollReveal>
            </div>
          </div>

          {/* Achievement table */}
          <ScrollReveal className="mt-10">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm">
              <dl className="divide-y divide-neutral-200">
                {storeRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1 px-6 py-4 sm:grid-cols-[10rem_1fr] sm:gap-8"
                  >
                    <dt className="text-sm font-semibold text-primary-700">
                      {row.label}
                    </dt>
                    <dd className="text-base text-neutral-900">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </ScrollReveal>

          {/* Food gallery */}
          <ScrollReveal className="mt-8">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <ImagePlaceholder
                alt="看板メニュー 魚貝系ラーメン全体像"
                className="aspect-square w-full rounded-xl object-cover shadow-sm"
                width={180}
                height={180}
              />
              <ImagePlaceholder
                alt="トッピング・具材クローズアップ"
                className="aspect-square w-full rounded-xl object-cover shadow-sm"
                width={180}
                height={180}
              />
              <ImagePlaceholder
                alt="スープ素材 煮干し・節類"
                className="aspect-square w-full rounded-xl object-cover shadow-sm"
                width={180}
                height={180}
              />
              <ImagePlaceholder
                alt="サイドメニュー"
                className="aspect-square w-full rounded-xl object-cover shadow-sm"
                width={180}
                height={180}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── 6. 受講生へのメッセージ ─── */}
      <section
        className="bg-gradient-to-b from-primary-50 to-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-center text-2xl font-bold tracking-tight text-neutral-900">
              受講生へのメッセージ
            </h2>
            <p className="mx-auto mt-3 max-w-[32rem] text-center text-base leading-relaxed text-neutral-600">
              新ラーメン学校の受講を検討されているすべての方へ、代表・
              <span className="whitespace-nowrap">羽田太志</span>
              からのメッセージです。
            </p>
          </ScrollReveal>

          <ScrollReveal className="mt-10">
            <div className="relative mx-auto max-w-[44rem] rounded-3xl bg-white p-8 shadow-lg sm:p-12">
              {/* Decorative quote mark */}
              <Quote
                className="absolute left-6 top-6 h-16 w-16 text-primary-100 sm:left-10 sm:top-10"
                aria-hidden="true"
              />

              <div className="relative space-y-7 text-[1.0625rem] leading-[1.9] text-neutral-700">
                <p>
                  このページを読んでくださっているあなたは、ラーメン店の開業を本気で考えている方だと思います。あるいはまだ迷っている段階かもしれません。どちらであっても、私はあなたの力になりたいと考えています。
                </p>
                <p>
                  私は<span className="whitespace-nowrap">60歳</span>
                  で、飲食業の経験がゼロの状態からラーメン店を始めました。だからこそ、初めてラーメンを作る人の気持ちがよくわかります。何がわからないのか、どこでつまずくのか、いつ心が折れそうになるのか。そのすべてを私自身が経験してきました。
                </p>
                <p>
                  新ラーメン学校では、私が
                  <span className="whitespace-nowrap">4年間</span>
                  かけて積み上げたもののすべてを、
                  <span className="whitespace-nowrap">5日間</span>
                  であなたに渡します。レシピも、経営の知識も、失敗から得た教訓も、出し惜しみは一切しません。あなたが本気なら、私も本気でお伝えします。
                </p>
                <p>
                  ラーメン店の開業は簡単ではありません。しかし、正しい準備をすれば、未経験からでも結果を出すことはできます。私自身がその証拠です。あなたが目的地に到達するまで、私は伴走し続けます。まずは気軽にお電話ください。まだ決めていなくても構いません。あなたの話を聞かせてください。
                </p>
              </div>

              {/* Signature + avatar */}
              <div className="mt-8 flex items-center justify-end gap-4">
                <p className="text-lg font-bold italic text-neutral-800">
                  <span className="whitespace-nowrap">羽田太志</span>
                </p>
                <ImagePlaceholder
                  alt="代表 羽田太志 - 笑顔のポートレート"
                  className="h-[72px] w-[72px] rounded-full border-4 border-white object-cover shadow-md"
                  width={72}
                  height={72}
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── 7. CTA ─── */}
      <ContactCtaSection />
    </>
  );
}
