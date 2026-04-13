import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const achievements = [
  {
    label: "開業",
    value:
      "2022年1月・代表60歳・飲食業完全未経験からスタート",
  },
  {
    label: "達成",
    value: "開業4年目でWeb評価・地域1番店を獲得",
  },
  {
    label: "特徴",
    value:
      "魚貝系ラーメン専門、素材の選定から仕込みまで代表が一貫して手がける",
  },
];

const testimonials = [
  {
    quote:
      '定年後の開業で不安しかなかったが、5日間で"自分にもできる"と確信が持てた。事業計画の作り方を学べたことで、銀行への融資申請もスムーズに進んだ',
    attribution: "60代男性",
  },
  {
    quote:
      "他のラーメン学校も検討したが、実際に営業している店のレシピを教えてくれるのはここだけだった。しかも原価計算のツールまでもらえて、開業後も重宝している",
    attribution: "50代男性",
  },
  {
    quote:
      "少人数だから質問しやすく、自分のペースで実作できた。妻と一緒に受講できたのも大きかった",
    attribution: "40代夫婦",
  },
];

export default function AchievementSection() {
  return (
    <section
      className="bg-neutral-50"
      style={{ padding: "var(--space-section) 0" }}
    >
      <div className="mx-auto max-w-[var(--container-content)] px-6">
        {/* Heading */}
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
            店舗実績が証明する指導力
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-primary-700">
            新ラーメン学校のカリキュラムは、代表自身が未経験から<span className="whitespace-nowrap">地域No.1</span>の店をつくり上げた実体験をもとに構築されています。
          </p>
        </ScrollReveal>

        {/* Body + Image */}
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_0.7fr]">
          <ScrollReveal>
            <div className="space-y-4 text-base leading-relaxed text-neutral-700">
              <p>
                ラーメン店「西尾久さんご」は、<span className="whitespace-nowrap">2022年1月</span>に東京都荒川区西尾久で開業しました。代表の羽田太志が<span className="whitespace-nowrap">60歳</span>で定年退職した後、飲食業の経験がまったくない状態から始めた店です。独自の魚貝系スープと丁寧な仕込みが評判を呼び、開業から<span className="whitespace-nowrap">4年目</span>にしてWeb評価で地域の<span className="whitespace-nowrap">1番店</span>を獲得するまでに成長しました。
              </p>
              <p>
                この実績が意味することは明確です。新ラーメン学校で教えるレシピ・経営ノウハウ・開業準備の方法は、机上の空論ではなく、実際の店舗運営で結果を出し続けている「本物」であるということ。受講生は、今この瞬間もお客様に提供されているラーメンのすべてを直接学ぶことができます。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <ImagePlaceholder
              alt="店舗外観"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
              width={600}
              height={450}
            />
          </ScrollReveal>
        </div>

        {/* Achievement table */}
        <ScrollReveal className="mt-12">
          <h3 className="mb-4 text-sm font-semibold tracking-wider text-neutral-500">
            数字で見る「西尾久さんご」の実績
          </h3>
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="bg-primary-50">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-primary-800">
                    実績
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-primary-800">
                    内容
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {achievements.map((item) => (
                  <tr key={item.label}>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-neutral-900">
                      {item.label}
                    </td>
                    <td className="px-6 py-4 text-base text-neutral-700">
                      {item.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* Testimonials */}
        <ScrollReveal className="mt-16">
          <h3 className="text-xl font-semibold text-neutral-900">
            卒業生の声
          </h3>
        </ScrollReveal>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                <span
                  className="text-4xl leading-none text-primary-300"
                  aria-hidden="true"
                >
                  &#8220;
                </span>
                <blockquote className="mt-2 flex-1 text-base leading-relaxed text-neutral-700">
                  {t.quote}
                </blockquote>
                <p className="mt-4 text-sm font-medium text-neutral-500">
                  {t.attribution}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal className="mt-10 text-center">
          <Link
            href="/about#achievements"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800"
          >
            代表と店舗の実績を詳しく見る
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
