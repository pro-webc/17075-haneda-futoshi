import {
  ChefHat,
  Users,
  LineChart,
  Handshake,
  Check,
  Quote,
  User,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import FaqAccordion from "@/components/FaqAccordion";
import ContactCtaSection from "@/components/ContactCtaSection";

/* ---------- data ---------- */

const specs = [
  { label: "受講期間", value: "5日間の集中カリキュラム" },
  { label: "開催頻度", value: "月1回" },
  { label: "定員", value: "1回あたり最大4組（少人数制）" },
  {
    label: "受講料",
    value: "1組 38万円（税込）※夫婦参加も1組扱い",
  },
  { label: "講師", value: "代表・羽田太志が全日程を直接指導" },
  {
    label: "対象",
    value: "小さなラーメン店の独立開業を本気で目指す方",
  },
  {
    label: "会場",
    value:
      "ラーメン店「西尾久さんご」店舗内（東京都荒川区西尾久7-1-10）",
  },
  {
    label: "卒業特典",
    value: "オリジナル原価計算ツール提供・開業後の継続フォローアップ",
  },
];

const reasons = [
  {
    icon: ChefHat,
    badge: "業界唯一",
    title: "営業中店舗のレシピ完全伝授",
    imageAlt: "完成ラーメン",
    body: "他のラーメン学校に「実際に営業している店舗のレシピを教えてくれますか？」と聞いてみてください。答えはNoのはずです。新ラーメン学校では、現在営業中の「西尾久さんご」で実際にお客様に提供しているレシピのすべてを受講生に公開し、完全に伝授します。スープの出汁の取り方、麺の選定基準、チャーシューの仕込み方法、タレの配合比率まで、一切の出し惜しみはありません。一般的な製法や基本レシピを教えるにとどまる他校とは、出発点そのものがまったく異なります。",
  },
  {
    icon: Users,
    badge: "",
    title: "現役店主による全日程直接指導",
    imageAlt: "代表の調理風景",
    body: "講師は開業4年目でWeb評価地域1番店を達成した代表・羽田太志本人です。教科書的な知識ではなく、毎日の営業で磨き続けている現場の判断力と技術を直接学ぶことができます。一般的な大手スクールでは受講生30名以上に対して講師が巡回する形式が多く、個別の質問や手元の指導が行き届かないケースが少なくありません。新ラーメン学校は最大4組の少人数制で、5日間の全日程を代表本人が担当するため、受講生一人ひとりの疑問や課題にその場で向き合い、納得いくまで指導します。",
  },
  {
    icon: LineChart,
    badge: "",
    title: "レシピだけでなく経営の全体像を教える",
    imageAlt: "経営知識・原価計算",
    body: "ラーメンの作り方を学ぶだけでは、店は続きません。新ラーメン学校では、マインドセット、マーケティングの基礎、事業計画の作成方法、銀行への融資申請、原価計算まで「ラーメン屋として生き残るために必要なことの全体像」を5日間で伝えます。特に原価管理については、卒業時に代表が自ら作成したオリジナル原価計算ツールを提供します。新商品の食材費と販売価格を入力するだけで1杯あたりの原価率が自動で算出されるため、開業後にメニュー価格を決める際の判断基準として日常的に活用できます。実際に店を経営している代表が「これがなかったら利益管理はできなかった」と語るツールです。",
  },
  {
    icon: Handshake,
    badge: "",
    title: "開業後もつづく伴走支援",
    imageAlt: "伴走支援・相談風景",
    body: "5日間のカリキュラムで終わりではありません。卒業後も、物件選びの相談、内装工事の段取り、仕入れ先の探し方、メニュー構成の壁打ちなど、開業準備から実際のオープン、さらにその先の運営まで、代表が継続的に相談に応じます。「オープンするだけではなく、継続するには何が大切か」まで見据えた支援体制が、新ラーメン学校の根幹です。生徒が目的地に到達するまで支え続ける。それがこの学校の揺るがない使命です。",
  },
];

const curriculum = [
  {
    day: 1,
    theme: "マインドセット・業界理解",
    imageAlt: "店舗見学・オリエンテーション",
    items: [
      "オリエンテーション",
      "自己紹介と受講目標の共有",
      "「なぜラーメン店を開くのか」自分自身の動機を言語化するワーク",
      "ラーメン業界の現状と開業のリアル（成功率・失敗の主因）",
      "代表の開業ストーリーから学ぶ心構え",
      "店舗見学：営業中の「西尾久さんご」の厨房・客席・動線を体感",
    ],
  },
  {
    day: 2,
    theme: "レシピ伝授 ― スープ・タレ",
    imageAlt: "スープ仕込み風景",
    items: [
      "「西尾久さんご」の魚貝系スープのレシピ全公開",
      "素材の選定基準と仕入れ先の考え方",
      "出汁の取り方：火加減・時間・温度管理の実演と実技",
      "タレ（かえし）の配合比率と調整方法",
      "受講生全員が自分の手でスープを炊き、味見と微調整を繰り返す実作演習",
    ],
  },
  {
    day: 3,
    theme: "レシピ伝授 ― 麺・具材・盛り付け",
    imageAlt: "完成ラーメン",
    items: [
      "麺の選定基準（太さ・加水率・小麦の種類）と製麺所との付き合い方",
      "チャーシュー・味玉・メンマ等の具材仕込み方法（全レシピ公開）",
      "盛り付けの手順とビジュアルの作り方",
      "1杯のラーメンを最初から最後まで通しで仕上げる実技演習",
      "試食と代表によるフィードバック",
    ],
  },
  {
    day: 4,
    theme: "経営知識 ― 事業計画・融資・マーケティング",
    imageAlt: "座学・経営知識",
    items: [
      "事業計画書の作成方法（記載項目・金融機関が重視するポイント）",
      "日本政策金融公庫・銀行への融資申請の流れと準備書類",
      "開業資金の目安と資金計画の立て方",
      "原価計算の基本：食材原価率の目標設定と管理手法",
      "オリジナル原価計算ツールの使い方レクチャー",
      "マーケティングの基礎：Googleビジネスプロフィール・SNS活用・口コミ獲得の考え方",
    ],
  },
  {
    day: 5,
    theme: "総合実技・卒業",
    imageAlt: "卒業実技・達成",
    items: [
      "2日目〜3日目のレシピを受講生が一人で再現する卒業実技（スープ仕込み→タレ合わせ→具材準備→盛り付け→完成）",
      "代表による最終フィードバックと改善アドバイス",
      "開業後の運営で大切にすべきこと（まとめ講義）",
      "オリジナル原価計算ツールの贈呈",
      "卒業後のフォローアップ体制の説明と個別相談",
    ],
  },
];

const pricingRows = [
  { label: "受講料", value: "1組 38万円（税込）", highlight: true },
  { label: "夫婦・パートナー参加", value: "2名まで1組扱い（追加料金なし）" },
  { label: "定員", value: "1回の開催につき最大4組" },
  {
    label: "開催頻度",
    value:
      "月1回（次回開催日は電話またはお問い合わせフォームにてご確認ください）",
  },
  { label: "受講期間", value: "5日間（連続日程）" },
  {
    label: "会場",
    value:
      "ラーメン店「西尾久さんご」店舗内（東京都荒川区西尾久7-1-10）",
  },
  {
    label: "お支払い方法",
    value: "銀行振込（申込後にお振込先をご案内いたします）",
  },
  { label: "お支払い期限", value: "受講開始日の14日前まで" },
];

const includedItems = [
  "5日間のカリキュラム全日程（座学・実技すべて）",
  "調理実技に使用する食材費",
  "「西尾久さんご」全レシピの書面資料",
  "オリジナル原価計算ツール（デジタルデータ）",
  "卒業後の継続フォローアップ（開業相談・運営相談）",
];

const conditions = [
  "小さなラーメン店の独立開業を本気で目指す意思があること",
  "5日間の全日程に参加できること",
  "特別な調理経験・飲食業経験は不問（完全未経験の方も歓迎）",
  "年齢制限なし（代表自身が60歳から未経験で開業しています）",
];

const cancellationRows = [
  { timing: "受講開始日の30日前まで", fee: "無料（全額返金）" },
  { timing: "受講開始日の14日前まで", fee: "受講料の30%" },
  { timing: "受講開始日の7日前まで", fee: "受講料の50%" },
  { timing: "受講開始日の6日前以降", fee: "受講料の100%（返金不可）" },
];

const testimonials = [
  {
    attr: "60代男性 ― 定年退職後の開業を目指して受講",
    body: "定年後にラーメン店を開きたいと漠然と考えていましたが、何から手をつければいいのかまったくわからない状態でした。他のスクールも調べましたが、大人数の教室形式で基礎を一通り教えるだけという印象が強く、実際の店の運営に直結する内容なのか不安がありました。新ラーメン学校を選んだ決め手は、営業中の店舗のレシピをそのまま教えてくれるという点です。5日間を通じて、スープの仕込みから盛り付けまでを自分の手で何度も繰り返し、\"自分にもできる\"という確信が持てました。特にありがたかったのは事業計画の作り方です。融資に必要な書類の書き方まで具体的に教わり、銀行への申請もスムーズに進みました。",
  },
  {
    attr: "50代男性 ― 脱サラして自分の店を持つことが夢",
    body: "会社員を30年続けてきましたが、ずっとラーメン店をやりたいという夢がありました。独学でレシピを試作していた時期もありましたが、プロの味とは程遠く、独力では限界を感じていました。新ラーメン学校に通って驚いたのは、実際にお客様に出しているレシピをそのまま教えてもらえることです。他のスクールにも問い合わせましたが、営業中の店のレシピを公開しているところは見つかりませんでした。それに加えて原価計算ツールがもらえたのは本当にありがたかった。材料費を入力するだけで原価率が出るので、メニューの価格設定で迷うことがなくなりました。開業後もツールを毎日使っています。",
  },
  {
    attr: "40代夫婦 ― 夫婦で小さなラーメン店を開く計画",
    body: "夫婦二人でラーメン店を開くのが目標で、一緒に受講できるスクールを探していました。新ラーメン学校は夫婦参加でも1組扱いで追加料金がかからず、二人とも全日程に参加できるのが決め手でした。少人数制なので質問もしやすく、自分たちのペースで実作に取り組めたのが大きかったです。特に3日目の麺と具材の仕込み実技では、羽田さんが手元を見ながら一つひとつ丁寧にフィードバックしてくれて、二人とも手順が体に染み込む感覚がありました。受講前は不安だらけでしたが、5日間を終えた時には\"やれる\"という気持ちに変わっていました。今は物件探しの段階ですが、羽田さんに相談しながら進められるので心強いです。",
  },
];

const faqItems = [
  {
    q: "飲食業の経験がまったくありませんが、受講できますか？",
    a: "はい、問題ありません。新ラーメン学校は飲食業の経験がまったくない方を対象に設計しています。代表の羽田太志自身も60歳の定年退職後に飲食業完全未経験からラーメン店を開業しています。包丁の握り方や火加減の基本から丁寧に指導しますので、調理経験に自信がない方も安心してご参加ください。受講生の多くは飲食業以外の仕事から転身を考えている方です。",
  },
  {
    q: "受講後、すぐに開業しなくても大丈夫ですか？",
    a: "はい、受講後の開業時期に条件はありません。「まずは知識と技術を身につけたい」「3年後に開業を考えているが今のうちに学んでおきたい」という方も歓迎します。5日間で学んだ内容はレシピ書面資料と原価計算ツールとしてお渡ししますので、受講後に繰り返し復習できます。開業準備を始める段階になった際には、改めて代表に相談いただくことも可能です。",
  },
  {
    q: "夫婦やパートナーと一緒に受講する場合、追加料金はかかりますか？",
    a: "かかりません。新ラーメン学校では「1組」を受講単位としており、夫婦やパートナーなど2名までの参加であれば1組38万円（税込）の受講料のみで、追加費用は一切発生しません。夫婦で開業を検討されている方には、お二人揃っての受講を強くお勧めしています。二人とも同じカリキュラムを体験することで、開業後の役割分担やコミュニケーションがスムーズになります。",
  },
  {
    q: "新ラーメン学校で教わるレシピは、そのまま自分の店で使ってよいのですか？",
    a: "はい、受講生が自身の店舗でそのまま使用していただくことを前提に教えています。レシピの利用に制限はありません。実際に「西尾久さんご」で提供しているレシピをそのまま再現していただくことも、自分なりにアレンジを加えて独自のメニューを開発する土台としていただくことも自由です。ただし、レシピを第三者に販売・譲渡することはご遠慮いただいています。",
  },
  {
    q: "他のラーメン学校との違いは何ですか？",
    a: "最も大きな違いは「営業中の店舗のレシピを完全に公開すること」と「代表本人が全日程を直接指導すること」の2点です。一般的なラーメン学校では、スクール用に用意した基本的な製法を教える形式が主流であり、講師が実際に営業している自分の店のレシピを公開するケースはほぼありません。新ラーメン学校では、Web評価地域1番店を獲得した「西尾久さんご」の全レシピを受講生に惜しみなく伝えます。さらに最大4組の少人数制で全日程を代表が指導するため、一人ひとりの理解度と進捗に合わせたきめ細かい対応が可能です。",
  },
  {
    q: "開業資金はどのくらい必要ですか？融資の相談もできますか？",
    a: "開業資金は物件の条件（居抜き・スケルトン）、立地、規模によって大きく異なりますが、小規模なラーメン店の場合、一般的には500万〜1,500万円程度が目安です。4日目のカリキュラムで事業計画書の作成方法と融資申請の流れを詳しく学びますので、受講後に具体的な金額と資金調達の計画を立てられるようになります。日本政策金融公庫の創業融資制度をはじめ、どのような選択肢があるかもカリキュラム内で解説します。卒業後に融資申請の相談をしていただくことも可能です。",
  },
  {
    q: "受講中の宿泊先は用意されていますか？",
    a: "申し訳ございませんが、宿泊施設のご用意はありません。遠方からお越しの方には、会場（東京都荒川区西尾久7-1-10）周辺の宿泊施設をご自身で手配いただいております。最寄り駅は都電荒川線「西尾久三丁目」停留場で、日暮里駅や三河島駅からも近く、都内の宿泊施設からのアクセスは良好です。ご希望の方には周辺のホテル情報をお伝えすることも可能ですので、お気軽にお問い合わせください。",
  },
];

/* ---------- page ---------- */

export default function SchoolPage() {
  return (
    <>
      {/* ─── Hero ─── */}
      <PageHero
        title="新ラーメン学校"
        catchphrase="本物を、全部教える"
        subtitle="現役店主が営業中店舗のレシピから経営ノウハウまで ― 開業の全てを伝授する5日間集中スクール"
        location="東京都荒川区西尾久"
        breadcrumbs={[
          { label: "TOP", href: "/" },
          { label: "新ラーメン学校" },
        ]}
        imageAlt="新ラーメン学校 - 厨房での調理風景"
      />

      {/* ─── 新ラーメン学校とは ─── */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              新ラーメン学校とは
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-700">
              小さなラーメン店の独立開業を本気で目指す方のための、現役店主直伝・<span className="whitespace-nowrap">5日間</span>集中スクールです。
            </p>
          </ScrollReveal>

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_0.7fr]">
            <ScrollReveal>
              <div className="space-y-5 text-base leading-[1.85] text-neutral-700">
                <p>
                  新ラーメン学校は、趣味や体験目的ではなく「本気で自分の店を持ちたい方」に向けて設計された短期集中型のカリキュラムを提供しています。<span className="whitespace-nowrap">月1回</span>開催、<span className="whitespace-nowrap">1回あたり最大4組</span>の少人数制で、<span className="whitespace-nowrap">5日間</span>を通じて同じメンバーとともに学びます。講師は全日程を通じて代表の羽田太志本人が直接指導にあたり、大人数のスクールでは決して実現できない密度の高い学びの場を提供します。
                </p>
                <p>
                  最大の特徴は、今現在営業しているラーメン店「西尾久さんご」のレシピを完全に伝授することです。一般的な製法や基礎レシピにとどまる他のスクールとは一線を画し、素材の選定から仕込み、<span className="whitespace-nowrap">1杯</span>のラーメンが完成するまでの全工程を受講生自身の手で実作し、自分の舌で味を確かめます。「このスープ、この麺、このチャーシュー」という具体的なレシピのすべてを隠さず公開し、受講生がそのまま再現できるレベルまで落とし込みます。
                </p>
                <p>
                  さらにレシピだけでなく、マインドセット、事業計画の作成、融資の受け方、原価計算、マーケティングの基礎まで、ラーメン店を開業し継続運営するために必要な知識のすべてを<span className="whitespace-nowrap">5日間</span>に凝縮して伝えます。卒業後には代表自作のオリジナル原価計算ツールも提供し、新商品の値段を入力するだけで<span className="whitespace-nowrap">1杯</span>あたりの原価が自動算出できる実務的な支援ツールを持ち帰ることができます。
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <ImagePlaceholder
                alt="受講風景 - 実技の様子"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
                width={600}
                height={450}
              />
            </ScrollReveal>
          </div>

          {/* Spec table */}
          <ScrollReveal className="mt-12">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <dl className="divide-y divide-neutral-100">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid gap-1 px-6 py-4 sm:grid-cols-[10rem_1fr] sm:gap-8"
                  >
                    <dt className="text-sm font-semibold text-primary-700">
                      {spec.label}
                    </dt>
                    <dd className="text-base text-neutral-900">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── 選ばれる理由 ─── */}
      <section
        id="reasons"
        className="bg-primary-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              この学校が選ばれる理由
            </h2>
            <p className="mt-4 max-w-[42rem] text-lg leading-relaxed text-neutral-600">
              「レシピを教えてくれるラーメン学校」は他にもあります。しかし、営業中の店舗の&ldquo;本物のレシピ&rdquo;を教えるスクールは、ここだけです。
            </p>
          </ScrollReveal>

          <div className="mt-12 space-y-10">
            {reasons.map((reason, i) => (
              <ScrollReveal key={reason.title} delay={i * 80}>
                <div className="flex flex-col gap-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:flex-row sm:gap-8 sm:p-8">
                  <ImagePlaceholder
                    alt={reason.imageAlt}
                    className="aspect-square w-full shrink-0 rounded-xl object-cover sm:w-36"
                    width={144}
                    height={144}
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                        <reason.icon className="h-5 w-5" />
                      </div>
                      {reason.badge && (
                        <span className="rounded-full bg-primary-600 px-3 py-0.5 text-xs font-semibold text-white">
                          {reason.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-xl font-semibold text-neutral-900">
                      {reason.title}
                    </h3>
                    <p className="mt-3 text-base leading-[1.85] text-neutral-600">
                      {reason.body}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5日間のカリキュラム ─── */}
      <section
        className="bg-white"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              <span className="whitespace-nowrap">5日間</span>のカリキュラム
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-700">
              レシピの実技から事業計画・融資・原価計算まで、ラーメン店の開業と継続運営に必要な全知識を<span className="whitespace-nowrap">5日間</span>に凝縮しました。座学と実作を交互に組み合わせ、頭と手の両方で習得する構成です。
            </p>
          </ScrollReveal>

          <ScrollReveal className="mt-6">
            <p className="text-base leading-[1.85] text-neutral-700">
              カリキュラムは「なぜラーメン店を開くのか」というマインドセットの確認から始まり、最終日には自分自身の手で一杯のラーメンを仕上げる卒業実技で締めくくります。<span className="whitespace-nowrap">5日間</span>で扱うテーマは大きく「考え方（マインドセット）」「技術（レシピ・調理実技）」「経営（事業計画・融資・原価管理）」の<span className="whitespace-nowrap">3領域</span>に分かれており、どれか一つでも欠ければ開業後に行き詰まるという代表自身の実体験をもとに設計されています。各日のカリキュラムには座学パートと実技パートの両方が含まれ、学んだ知識をその日のうちに手を動かして定着させる構成です。受講生同士が同じ課題に取り組む少人数制のため、互いの疑問や気づきが自然と共有され、学びの深度が増すことも大きな特徴です。
            </p>
          </ScrollReveal>

          {/* Timeline */}
          <div className="mt-12">
            {curriculum.map((day, i) => (
              <ScrollReveal key={day.day} delay={i * 60}>
                <div className="relative border-l-2 border-primary-200 py-6 pl-8">
                  <div className="absolute -left-[9px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-primary-500">
                    <div className="h-2 w-2 rounded-full bg-white" />
                  </div>
                  <div className="flex items-start gap-5">
                    <ImagePlaceholder
                      alt={day.imageAlt}
                      className="hidden aspect-square w-16 shrink-0 rounded-lg object-cover sm:block"
                      width={64}
                      height={64}
                    />
                    <div className="flex-1">
                      <span className="inline-flex items-center rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
                        <span className="whitespace-nowrap">{day.day}日目</span>
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-neutral-900">
                        {day.theme}
                      </h3>
                      <ul className="mt-3 space-y-1.5">
                        {day.items.map((item, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 text-sm leading-relaxed text-neutral-600"
                          >
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-400"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-8">
            <p className="text-sm leading-relaxed text-neutral-500">
              ※各日の所要時間は約<span className="whitespace-nowrap">6〜8時間</span>を想定しています（休憩含む）。実技中心の<span className="whitespace-nowrap">2日目</span>・<span className="whitespace-nowrap">3日目</span>・<span className="whitespace-nowrap">5日目</span>は調理時間の関係で長めになる場合があります。カリキュラムの進行は受講生の理解度に合わせて柔軟に調整するため、上記は目安です。
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── 受講料・受講条件 ─── */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              受講料・受講条件
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              新ラーメン学校の受講料と参加条件の詳細です。夫婦やパートナーとの参加も<span className="whitespace-nowrap">1組</span>扱いのため、追加費用はかかりません。
            </p>
          </ScrollReveal>

          {/* Pricing table */}
          <ScrollReveal className="mt-10">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <dl className="divide-y divide-neutral-100">
                {pricingRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1 px-6 py-4 sm:grid-cols-[11rem_1fr] sm:gap-8"
                  >
                    <dt className="text-sm font-semibold text-primary-700">
                      {row.label}
                    </dt>
                    <dd
                      className={`text-base text-neutral-900 ${
                        row.highlight ? "text-xl font-bold" : ""
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </ScrollReveal>

          {/* Included */}
          <ScrollReveal className="mt-8">
            <div className="rounded-2xl bg-primary-50 p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-neutral-900">
                受講料に含まれるもの
              </h3>
              <ul className="mt-4 space-y-2.5">
                {includedItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-base text-neutral-700"
                  >
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Conditions */}
          <ScrollReveal className="mt-8">
            <h3 className="text-lg font-semibold text-neutral-900">
              受講条件
            </h3>
            <ul className="mt-4 space-y-2.5">
              {conditions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-base text-neutral-700"
                >
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Cancellation policy */}
          <ScrollReveal className="mt-10">
            <h3 className="text-lg font-semibold text-neutral-900">
              キャンセルポリシー
            </h3>
            <div className="mt-4 overflow-hidden rounded-xl border border-neutral-200 bg-white">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-neutral-100">
                    <th className="px-5 py-3 text-left font-semibold text-neutral-700">
                      タイミング
                    </th>
                    <th className="px-5 py-3 text-left font-semibold text-neutral-700">
                      キャンセル料
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {cancellationRows.map((row) => (
                    <tr key={row.timing}>
                      <td className="px-5 py-3 text-neutral-700">
                        {row.timing}
                      </td>
                      <td className="px-5 py-3 text-neutral-900">
                        {row.fee}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-neutral-500">
              ※やむを得ない事情（天災・入院等）の場合は、次回開催への振替も相談に応じます。まずはお電話にてご連絡ください。
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── 講師紹介 ─── */}
      <section
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              講師紹介
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              新ラーメン学校の全カリキュラムは、代表の羽田太志が自ら直接指導します。
            </p>
          </ScrollReveal>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[0.45fr_0.55fr]">
            <ScrollReveal>
              <ImagePlaceholder
                alt="代表 羽田太志 ポートレート"
                className="aspect-[3/4] w-full rounded-2xl object-cover shadow-lg"
                width={450}
                height={600}
              />
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <p className="text-sm font-semibold tracking-wider text-primary-600">
                講師
              </p>
              <h3 className="mt-1 text-2xl font-bold text-neutral-900">
                <span className="whitespace-nowrap">羽田太志</span>
              </h3>
              <p className="mt-1 text-base text-neutral-500">
                <span className="whitespace-nowrap">西尾久さんご</span> 代表 /{" "}
                <span className="whitespace-nowrap">新ラーメン学校</span> 主宰
              </p>

              <div className="mt-6 space-y-4 text-base leading-[1.85] text-neutral-700">
                <p>
                  長年会社員として勤務した後、<span className="whitespace-nowrap">60歳</span>の定年退職を機に飲食業への挑戦を決意。飲食業の経験がまったくない状態から準備を始め、<span className="whitespace-nowrap">2022年1月</span>に東京都荒川区西尾久にラーメン店「西尾久さんご」を開業。独自に開発した魚貝系スープと丁寧な仕込みが地元を中心に評判を集め、開業<span className="whitespace-nowrap">4年目</span>にしてWeb評価で<span className="whitespace-nowrap">地域1番店</span>を獲得するまでに成長させた。自身が開業準備で経験した試行錯誤と苦労を他の開業希望者に味わわせたくないという思いから、新ラーメン学校を開校。レシピから経営まで、自らの全経験と全ノウハウを惜しみなく伝える。
                </p>
              </div>

              <ul className="mt-6 space-y-1.5 text-sm text-neutral-600">
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                  <span className="whitespace-nowrap">2022年1月</span>：飲食業完全未経験から「西尾久さんご」を開業
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                  開業<span className="whitespace-nowrap">4年目</span>：Web評価・<span className="whitespace-nowrap">地域1番店</span>を獲得
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                  看板メニュー：魚貝系ラーメン（素材の選定から仕込みまで代表が一貫して手がける）
                </li>
              </ul>

              {/* Message */}
              <div className="mt-8 rounded-2xl bg-primary-50 p-6">
                <Quote
                  className="h-8 w-8 text-primary-300"
                  aria-hidden="true"
                />
                <p className="mt-3 text-base italic leading-[1.85] text-neutral-700">
                  「私は<span className="whitespace-nowrap">60歳</span>で、飲食業の経験がゼロの状態からラーメン店を始めました。だからこそ、初めてラーメンを作る人の気持ちがよくわかります。何がわからないのか、どこでつまずくのか、そのすべてを私自身が経験してきました。新ラーメン学校では、私が<span className="whitespace-nowrap">4年間</span>かけて積み上げたもののすべてを、<span className="whitespace-nowrap">5日間</span>であなたに渡します。レシピも、経営の知識も、出し惜しみは一切しません。あなたが本気なら、私も本気でお伝えします。」
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 卒業生の声 ─── */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              卒業生の声
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              新ラーメン学校で学び、開業への一歩を踏み出した卒業生の声をご紹介します。
            </p>
            <p className="mt-2 text-sm text-neutral-400">
              ※以下の卒業生の声は開校前の想定内容であり、実際の卒業生の声が集まり次第、順次差し替えます。
            </p>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
                      <User className="h-6 w-6 text-neutral-400" />
                    </div>
                    <p className="text-sm font-medium text-neutral-500">
                      {t.attr}
                    </p>
                  </div>
                  <span
                    className="mt-4 text-4xl leading-none text-primary-200"
                    aria-hidden="true"
                  >
                    &#8220;
                  </span>
                  <blockquote className="mt-2 flex-1 text-base leading-[1.85] text-neutral-700">
                    {t.body}
                  </blockquote>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── よくある質問 ─── */}
      <section
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-narrow)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              よくある質問
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              受講をご検討中の方からよくいただくご質問と、その回答をまとめました。
            </p>
          </ScrollReveal>
          <ScrollReveal className="mt-10">
            <FaqAccordion items={faqItems} />
          </ScrollReveal>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <ContactCtaSection />
    </>
  );
}
