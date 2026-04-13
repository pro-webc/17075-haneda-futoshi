import {
  ChefHat,
  BookOpen,
  Calculator,
  Shield,
  Users,
  Utensils,
  FlaskConical,
  LineChart,
  Check,
} from "lucide-react";
import SubHero from "@/components/SubHero";
import ScrollReveal from "@/components/ScrollReveal";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import FaqAccordion from "@/components/FaqAccordion";
import ContactCtaSection from "@/components/ContactCtaSection";

const faqItems = [
  {
    q: "飲食業の経験がなくても受講できますか？",
    a: "はい、未経験の方を対象としたカリキュラムです。代表自身も飲食未経験から開業しています。基礎から丁寧にお伝えします。",
  },
  {
    q: "夫婦で参加できますか？",
    a: "はい、ご夫婦やパートナーと一緒に受講される場合も1組扱いで、追加料金はかかりません。",
  },
  {
    q: "開催頻度と定員を教えてください。",
    a: "月1回の開催で、最大4組の少人数制です。一人ひとりに丁寧に指導するための定員です。",
  },
  {
    q: "卒業後のサポートはありますか？",
    a: "はい、開業準備期間中のご相談に応じています。目的地に到達するまで伴走します。",
  },
  {
    q: "秘密保持契約とは何ですか？",
    a: "お教えするレシピの価値を守るため、受講者との間で締結する契約です。レシピの第三者への開示を禁止します。",
  },
  {
    q: "宿泊先の紹介はありますか？",
    a: "近隣の宿泊施設をご案内可能です。お気軽にお問い合わせください。",
  },
];

export default function SchoolPage() {
  return (
    <>
      <SubHero
        title="新ラーメン学校"
        subtitle="営業中店舗のレシピ完全伝授。5日間で開業の全てを学ぶ。"
        imageAlt="新ラーメン学校 - 調理実習風景"
      />

      {/* Empathy */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-narrow)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              こんな不安を抱えていませんか
            </h2>
          </ScrollReveal>

          <div className="mt-10 space-y-8">
            {[
              {
                title: "定年後の開業、何から始めればいいかわからない",
                body: "インターネットで調べても、厨房機器の販売サイトか一般論のスクールばかり。本当に必要な情報に辿り着けないもどかしさ。",
              },
              {
                title: "飲食未経験で本当にやっていけるのか",
                body: "飲食業の経験者でも成功の保証はありません。未経験ならなおさら、何を準備すればよいか見当がつかない。",
              },
              {
                title: "退職金を失ったら人生設計が狂う",
                body: "人生後半の大切な資金を投じる決断。失敗は取り返しがつきません。だからこそ、正しい準備が必要です。",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 60}>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-neutral-600">
                    {item.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What */}
      <section
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto grid max-w-[var(--container-content)] items-center gap-12 px-6 lg:grid-cols-[1fr_0.8fr]">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              新ラーメン学校とは
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-700">
              <p>
                新ラーメン学校は、独立開業を目指す方のための実践型スクールです。
                実際に営業している店舗を教室に、本番さながらの環境で学びます。
              </p>
              <p>
                <span className="whitespace-nowrap">5日間</span>
                の集中カリキュラムで、
                レシピの習得だけでなく、事業計画の策定、原価計算、融資の獲得方法まで、
                開業に必要なすべてを体系的にお伝えします。
              </p>
              <p>
                最大
                <span className="whitespace-nowrap">4組</span>
                の少人数制で、一人ひとりに寄り添った指導を行います。
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100} className="hidden lg:block">
            <ImagePlaceholder
              alt="新ラーメン学校 - 実習の様子"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
              width={600}
              height={450}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Features */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              選ばれる理由
            </h2>
          </ScrollReveal>

          <div className="mt-10">
            <ScrollReveal>
              <h3 className="mb-6 text-sm font-semibold tracking-wider text-primary-600">
                レシピ・実技
              </h3>
            </ScrollReveal>
            <div className="space-y-8">
              {[
                {
                  icon: ChefHat,
                  title: "営業中店舗のレシピ完全伝授",
                  desc: "門外不出のレシピを一切出し惜しみなく公開。営業中の店舗だからこそ信頼できる、生きたレシピです。",
                },
                {
                  icon: Utensils,
                  title: "素材から1杯を実作",
                  desc: "座学だけでなく、実際に素材の選定から1杯を仕上げるまでの全工程を体験。体で覚える実践型です。",
                },
                {
                  icon: FlaskConical,
                  title: "オリジナルレシピ開発サポート",
                  desc: "自分だけの味を作りたい方へ。基礎レシピをベースに、あなたのオリジナルレシピ開発もサポートします。",
                },
              ].map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 60}>
                  <div className="flex gap-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-900">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-base leading-relaxed text-neutral-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <ScrollReveal>
              <h3 className="mb-6 text-sm font-semibold tracking-wider text-primary-600">
                経営・サポート
              </h3>
            </ScrollReveal>
            <div className="space-y-8">
              {[
                {
                  icon: LineChart,
                  title: "事業計画・融資獲得まで支援",
                  desc: "金融機関を納得させる事業計画書の作成から、融資面談のポイントまで丁寧に指導します。",
                },
                {
                  icon: Calculator,
                  title: "原価計算・継続運営ノウハウ",
                  desc: "開業後に長く続けるための原価管理、メニュー構成、売上管理の実践的なノウハウをお伝えします。",
                },
                {
                  icon: Shield,
                  title: "秘密保持契約による信頼担保",
                  desc: "レシピの価値を守るため、受講者との間で秘密保持契約を締結。真剣な方だけが参加できる環境です。",
                },
                {
                  icon: Users,
                  title: "卒業後も続く伴走支援",
                  desc: "卒業後の開業準備期間も相談に応じます。あなたが目的地に到達するまで、伴走者であり続けます。",
                },
              ].map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 60}>
                  <div className="flex gap-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-900">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-base leading-relaxed text-neutral-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              <span className="whitespace-nowrap">5日間</span>
              のカリキュラム
            </h2>
          </ScrollReveal>

          <div className="mt-10">
            {[
              {
                day: 1,
                title: "マインドセット・店舗見学",
                desc: "開業の心構え、成功する店と失敗する店の違い、当店の運営を実際に見学します。",
              },
              {
                day: 2,
                title: "事業計画・融資戦略",
                desc: "事業計画書の作成実習。金融機関が見るポイント、融資を勝ち取るための準備を学びます。",
              },
              {
                day: 3,
                title: "レシピ伝授・仕込み実技",
                desc: "スープ、タレ、麺、トッピングの全レシピを公開。素材の選定から仕込みまでを実践します。",
              },
              {
                day: 4,
                title: "調理実技・1杯を仕上げる",
                desc: "仕込んだ素材から実際に1杯を完成させます。盛り付け、提供のタイミングまで体で覚えます。",
              },
              {
                day: 5,
                title: "原価計算・経営計画・まとめ",
                desc: "原価計算の実習、継続運営のポイント、開業までのロードマップを作成して修了です。",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.day} delay={i * 60}>
                <div className="relative border-l-2 border-primary-200 py-8 pl-8">
                  <div className="absolute -left-[9px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-primary-500">
                    <div className="h-2 w-2 rounded-full bg-white" />
                  </div>
                  <span className="inline-flex items-center rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
                    Day {item.day}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-narrow)] px-6 text-center">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              受講料金
            </h2>
            <div className="mt-8 rounded-2xl bg-white p-10 shadow-sm">
              <p className="text-sm text-neutral-500">
                <span className="whitespace-nowrap">5日間</span>
                集中カリキュラム
              </p>
              <p className="mt-4 text-3xl font-bold tracking-tight text-neutral-900">
                <span className="whitespace-nowrap">1組 38万円</span>
                <span className="ml-1 text-lg font-normal text-neutral-500">
                  （税込）
                </span>
              </p>
              <ul className="mx-auto mt-6 max-w-xs space-y-2 text-left text-sm text-neutral-600">
                {[
                  "全レシピの伝授",
                  "事業計画書作成サポート",
                  "原価計算テンプレート",
                  "卒業後の相談サポート",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-neutral-500">
                ※
                ご夫婦やパートナーと一緒に受講される場合も
                <span className="whitespace-nowrap">1組</span>
                扱いです
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Flow */}
      <section
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              ご利用の流れ
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: 1,
                title: "お電話で申込",
                desc: "まずはお電話でお申し込みください。",
              },
              {
                step: 2,
                title: "日程の調整",
                desc: "ご希望の月の開催日を調整します。",
              },
              {
                step: 3,
                title: "秘密保持契約",
                desc: "受講前に秘密保持契約を締結します。",
              },
              {
                step: 4,
                title: "5日間の受講",
                desc: "実際の店舗で集中カリキュラムを受講。",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 80}>
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-lg font-bold text-white">
                    {item.step}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              受講された方の声
            </h2>
          </ScrollReveal>

          <div className="mt-10 space-y-8">
            {[
              {
                quote:
                  "未経験で不安でしたが、5日間で開業に必要な全体像が見えました。事業計画書の作り方まで教えていただけたのが特に助かりました。",
                attr: "50代・会社員",
              },
              {
                quote:
                  "他のスクールとは全く違いました。実際に営業している店舗のレシピを学べるという信頼感。味の再現性に驚きました。",
                attr: "40代・飲食業経験者",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <blockquote className="rounded-2xl bg-white p-8 shadow-sm">
                  <p className="text-base leading-relaxed text-neutral-700">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-sm text-neutral-500">
                    &#8212; {item.attr}
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-narrow)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              よくある質問
            </h2>
          </ScrollReveal>
          <ScrollReveal className="mt-10">
            <FaqAccordion items={faqItems} />
          </ScrollReveal>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
