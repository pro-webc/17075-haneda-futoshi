import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Train,
  Car,
  Briefcase,
  Quote,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import ContactCtaSection from "@/components/ContactCtaSection";

/* ---------- data ---------- */

const companyRows = [
  { label: "屋号（会社名）", value: "西尾久さんご" },
  { label: "代表者", value: "羽田太志（はねだ ふとし）" },
  { label: "設立年月", value: "2022年1月" },
  {
    label: "所在地",
    value: "〒116-0011 東京都荒川区西尾久7-1-10",
  },
  {
    label: "電話番号",
    value: "090-8809-1147",
    href: "tel:09088091147",
  },
  {
    label: "メールアドレス",
    value: "aqua.fresca007@gmail.com",
    href: "mailto:aqua.fresca007@gmail.com",
  },
  {
    label: "営業時間（ラーメン店）",
    value:
      "11:00〜15:00 / 17:00〜21:00（定休日：火曜日）※仕込み状況により変更の場合あり",
  },
  {
    label: "事業内容",
    value:
      "ラーメン店「西尾久さんご」の運営 / 新ラーメン学校の運営",
  },
  {
    label: "最寄り駅",
    value:
      "都電荒川線「西尾久三丁目」停留場 徒歩2分 / JR常磐線「三河島」駅 徒歩15分 / 日暮里・舎人ライナー「赤土小学校前」駅 徒歩10分",
  },
];

const storeRows = [
  { label: "店名", value: "西尾久さんご" },
  { label: "ジャンル", value: "ラーメン（魚貝系）" },
  {
    label: "所在地",
    value: "〒116-0011 東京都荒川区西尾久7-1-10",
  },
  { label: "営業時間", value: "11:00〜15:00 / 17:00〜21:00" },
  {
    label: "定休日",
    value: "火曜日 ※仕込み状況により臨時休業の場合あり",
  },
  { label: "席数", value: "カウンター席のみ（少人数の店舗）" },
  { label: "看板メニュー", value: "魚貝系ラーメン" },
];

const accessRoutes = [
  {
    station: "都電荒川線「西尾久三丁目」停留場",
    time: "徒歩約2分",
    detail:
      "停留場を降りて尾久橋通り方面へ進み、最初の信号を右折してすぐ。最も近い交通機関です。",
  },
  {
    station: "JR常磐線「三河島」駅",
    time: "徒歩約15分",
    detail:
      "駅東口を出て明治通りを北へ進み、西尾久方面へ。都バス「西尾久三丁目」停留所で下車すると徒歩2分に短縮できます。",
  },
  {
    station: "日暮里・舎人ライナー「赤土小学校前」駅",
    time: "徒歩約10分",
    detail:
      "駅を出て西方向（尾久橋通り方面）へ進み、住宅街を抜けた先。",
  },
  {
    station: "JR山手線・京浜東北線「田端」駅",
    time: "徒歩約20分",
    detail:
      "北口を出て田端新町方面へ。バス利用の場合は都バスで「西尾久三丁目」下車が便利です。",
  },
];

/* ---------- page ---------- */

export default function CompanyPage() {
  return (
    <>
      {/* ─── Hero ─── */}
      <PageHero
        title="会社概要"
        subtitle="ラーメン店「西尾久さんご」と新ラーメン学校を運営する、私たちについて"
        location="東京都荒川区西尾久"
        breadcrumbs={[
          { label: "TOP", href: "/" },
          { label: "会社概要" },
        ]}
        imageAlt="会社概要 - 西尾久さんご店舗外観"
      />

      {/* ─── 私たちの想い ─── */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <div className="grid items-start gap-12 lg:grid-cols-[0.6fr_0.4fr]">
            <ScrollReveal>
              <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                私たちの想い
              </h2>

              <p className="mt-5 text-lg font-semibold leading-relaxed text-primary-700">
                「退職金の半分を失ってしまう人を、<span className="whitespace-nowrap">一人でも</span>減らしたい」。その一念が、新ラーメン学校の原点です。
              </p>

              <div className="mt-6 space-y-5 text-base leading-[1.85] text-neutral-700">
                <p>
                  ラーメンは日本人にとって最も身近な食べ物のひとつであり、「自分の店を持ちたい」と開業を志す人は後を絶ちません。しかし現実には、十分な準備がないまま開業に踏み切り、わずか数年で店を閉じるケースが非常に多いのが実情です。準備不足のまま開業すれば、退職金や貯蓄の大半を失い、再起が難しくなることもあります。代表の羽田太志は、自身が<span className="whitespace-nowrap">60歳</span>・飲食業完全未経験という状態からラーメン店を開業した経験を通じて、その苦労と試行錯誤のすべてを身をもって知っています。
                </p>
                <p>
                  羽田が開業準備を進めていた当時、「実際に営業している店の店主が、自分のレシピや経営判断のすべてを包み隠さず教えてくれる場」はどこにも存在しませんでした。見つかるのは厨房機器メーカーの広告か、一般的な基礎知識だけを扱う大手スクールばかりで、開業のリアルを知る現役の店主に直接教わる方法は皆無でした。その経験が、新ラーメン学校の設立を決意させた最大の理由です。
                </p>
                <p>
                  私たちが大切にしているのは「出し惜しみをしない」ということです。レシピも、経営ノウハウも、失敗から学んだ教訓も、すべてを受講生に渡します。受講生が開業という目的地に到達し、その店を長く続けていけるように、<span className="whitespace-nowrap">5日間</span>のカリキュラムだけで終わりにせず、卒業後も伴走し続けます。私たちの使命は「教えること」ではなく「受講生を目的地に届けること」です。一人ひとりの開業を、本気で支える。それが西尾久さんご・新ラーメン学校のすべての事業に通底する想いです。
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <ImagePlaceholder
                alt="代表 羽田太志 - 調理風景"
                className="aspect-[4/5] w-full rounded-2xl object-cover shadow-md"
                width={480}
                height={600}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 会社情報 ─── */}
      <section
        className="bg-white"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              会社情報
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              ラーメン店「西尾久さんご」と新ラーメン学校の基本情報です。
            </p>
          </ScrollReveal>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_auto]">
            <ScrollReveal>
              <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm">
                <dl className="divide-y divide-neutral-200">
                  {companyRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1 px-6 py-4 sm:grid-cols-[12rem_1fr] sm:gap-8"
                    >
                      <dt className="text-sm font-semibold text-primary-700">
                        {row.label}
                      </dt>
                      <dd className="text-base text-neutral-900">
                        {row.href ? (
                          <a
                            href={row.href}
                            className="text-primary-600 underline decoration-primary-200 transition-colors hover:text-primary-800 hover:decoration-primary-400"
                            style={{
                              transitionDuration: "var(--duration-fast)",
                            }}
                          >
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80} className="hidden lg:block">
              <ImagePlaceholder
                alt="西尾久さんご カラーロゴ"
                className="w-40 rounded-lg"
                width={160}
                height={160}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 代表紹介 ─── */}
      <section
        className="bg-primary-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              代表紹介
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              新ラーメン学校の全カリキュラムを自ら直接指導する、代表の羽田太志をご紹介します。
            </p>
          </ScrollReveal>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[0.4fr_0.6fr]">
            <ScrollReveal>
              <ImagePlaceholder
                alt="代表 羽田太志 ポートレート"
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

              <div className="mt-6 space-y-4 text-base leading-[1.85] text-neutral-700">
                <p>
                  長年にわたり会社員として勤務した後、<span className="whitespace-nowrap">60歳</span>の定年退職を機に「自分の手で何かを始めたい」という思いから飲食業への挑戦を決意しました。飲食業の経験はまったくなく、ラーメンの作り方も調理の基本も独学からのスタートでした。開業準備に約<span className="whitespace-nowrap">1年</span>をかけ、<span className="whitespace-nowrap">2022年1月</span>に東京都荒川区西尾久にラーメン店「西尾久さんご」を開業。独自に研究を重ねた魚貝系スープを看板メニューに据え、素材の選定から仕込み、盛り付けまでのすべてを自身の手で一貫して行うスタイルを貫いています。開業<span className="whitespace-nowrap">4年目</span>にしてWeb評価で<span className="whitespace-nowrap">地域1番店</span>を獲得し、飲食業未経験からでも本気で取り組めば結果を出せることを自ら証明しました。
                </p>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-semibold tracking-wider text-neutral-500">
                  資格・実績
                </h4>
                <ul className="mt-3 space-y-1.5 text-sm text-neutral-600">
                  <li className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                    食品衛生責任者
                  </li>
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
                  <li className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                    新ラーメン学校を開校し、開業希望者への全レシピ伝授・経営指導を開始
                  </li>
                </ul>
              </div>

              {/* Motto */}
              <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
                <Quote
                  className="h-8 w-8 text-primary-300"
                  aria-hidden="true"
                />
                <p className="mt-3 text-base italic leading-[1.85] text-neutral-700">
                  「出し惜しみはしない。本気で来る人には、本気で返す。」羽田は、自分が開業時に誰にも教えてもらえなかった苦労を、次の開業者には絶対に繰り返させたくないという信念を持っています。レシピも経営の知恵も、自分が持っているものは全部渡す。受講生が目的地に到達するまで支え続ける。言葉だけではなく、それを<span className="whitespace-nowrap">5日間</span>のカリキュラムと卒業後の伴走支援という形で実行しているのが、羽田太志という人物の根幹です。
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 店舗「西尾久さんご」について ─── */}
      <section
        className="bg-white"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              店舗「西尾久さんご」について
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              新ラーメン学校の会場でもあるラーメン店「西尾久さんご」は、受講生が学ぶ全レシピを実際にお客様に提供している現役の営業店舗です。
            </p>
          </ScrollReveal>

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_0.7fr]">
            <ScrollReveal>
              <div className="space-y-5 text-base leading-[1.85] text-neutral-700">
                <p>
                  「西尾久さんご」は<span className="whitespace-nowrap">2022年1月</span>に東京都荒川区西尾久で開業したラーメン店です。代表の羽田太志が素材の選定から仕込み、調理、盛り付けまでのすべてを一貫して手がけており、看板メニューである魚貝系ラーメンは、厳選した煮干しや節類から丁寧に引いたスープと、それを支えるタレの配合が評判を呼んでいます。開業当初から「自分が本当に美味しいと思える一杯を、毎日ぶれずに提供する」という姿勢を貫き、地元の常連客を中心にリピーターが着実に増加。開業<span className="whitespace-nowrap">4年目</span>にしてWeb評価で<span className="whitespace-nowrap">地域1番店</span>を獲得するまでに成長しました。
                </p>
                <p>
                  新ラーメン学校のカリキュラムは、この「西尾久さんご」の店舗内で実施されます。受講生は実際にお客様に提供しているのと同じ厨房で、同じ設備を使い、同じ素材でラーメンを作ります。教室用に用意された特別な環境ではなく、現役の営業店舗で学ぶからこそ、開業後の自分の店で再現できるリアルな技術が身につきます。
                </p>
              </div>
            </ScrollReveal>

            <div className="space-y-4">
              <ScrollReveal delay={60}>
                <ImagePlaceholder
                  alt="西尾久さんご 店舗外観"
                  className="aspect-[16/10] w-full rounded-2xl object-cover shadow-sm"
                  width={600}
                  height={375}
                />
              </ScrollReveal>
              <ScrollReveal delay={120}>
                <ImagePlaceholder
                  alt="西尾久さんご 店内カウンター"
                  className="aspect-[16/10] w-full rounded-2xl object-cover shadow-sm"
                  width={600}
                  height={375}
                />
              </ScrollReveal>
            </div>
          </div>

          {/* Store info table */}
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
            <div className="grid grid-cols-3 gap-4">
              <ImagePlaceholder
                alt="看板メニュー 魚貝系ラーメン"
                className="aspect-square w-full rounded-xl object-cover shadow-sm"
                width={240}
                height={240}
              />
              <ImagePlaceholder
                alt="トッピング・具材クローズアップ"
                className="aspect-square w-full rounded-xl object-cover shadow-sm"
                width={240}
                height={240}
              />
              <ImagePlaceholder
                alt="サイドメニュー"
                className="aspect-square w-full rounded-xl object-cover shadow-sm"
                width={240}
                height={240}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── アクセス ─── */}
      <section
        id="access"
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              アクセス
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              ラーメン店「西尾久さんご」（新ラーメン学校 会場）へのアクセス方法をご案内します。
            </p>
          </ScrollReveal>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[0.55fr_0.45fr]">
            {/* Map */}
            <ScrollReveal>
              <div className="overflow-hidden rounded-2xl shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3238.5!2d139.7422!3d35.7558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sja!2sjp!4v1"
                  className="aspect-[16/10] w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="西尾久さんご アクセスマップ"
                />
              </div>
              <div className="mt-4 flex items-start gap-3">
                <ImagePlaceholder
                  alt="西尾久さんご 外観"
                  className="h-16 w-16 shrink-0 rounded-lg object-cover"
                  width={64}
                  height={64}
                />
                <div>
                  <p className="text-sm font-medium text-neutral-900">
                    この外観が目印です
                  </p>
                  <p className="mt-0.5 text-sm text-neutral-500">
                    <span className="whitespace-nowrap">〒116-0011</span>{" "}
                    <span className="whitespace-nowrap">東京都荒川区</span>
                    <span className="whitespace-nowrap">西尾久7-1-10</span>
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Directions */}
            <ScrollReveal delay={80}>
              <h3 className="flex items-center gap-2 text-lg font-semibold text-neutral-900">
                <Train className="h-5 w-5 text-primary-600" />
                最寄り駅からのアクセス
              </h3>
              <div className="mt-5 space-y-4">
                {accessRoutes.map((route) => (
                  <div
                    key={route.station}
                    className="rounded-xl border-l-4 border-primary-400 bg-white py-4 pl-5 pr-4 shadow-sm"
                  >
                    <p className="text-sm font-semibold text-neutral-900">
                      {route.station}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-primary-600">
                      {route.time}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                      {route.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Car */}
              <div className="mt-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-neutral-900">
                  <Car className="h-5 w-5 text-primary-600" />
                  お車でのアクセス
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  店舗専用の駐車場はございません。お車でお越しの場合は近隣のコインパーキングをご利用ください。尾久橋通り沿いに複数のコインパーキングがあります。
                </p>
              </div>

              {/* Remote visitors */}
              <div className="mt-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-neutral-900">
                  <Briefcase className="h-5 w-5 text-primary-600" />
                  遠方からお越しの方へ
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  新幹線をご利用の場合は、東京駅または上野駅からJR山手線で田端駅へ、その後都電荒川線に乗り換えるルートが便利です。受講期間中（<span className="whitespace-nowrap">5日間</span>）の宿泊施設はご自身で手配をお願いしております。日暮里駅・三河島駅周辺にはビジネスホテルが複数あり、会場まで公共交通機関で<span className="whitespace-nowrap">15〜20分</span>程度でアクセス可能です。周辺の宿泊施設についてご質問がある場合はお気軽にお問い合わせください。
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <ContactCtaSection />
    </>
  );
}
