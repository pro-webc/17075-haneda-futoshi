import Link from "next/link";
import { ChefHat, Utensils, LineChart, Shield, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    icon: ChefHat,
    subtitle: "業界唯一",
    title: "営業中店舗のレシピ完全伝授",
    description:
      '他のラーメン学校に「実際に営業している店舗のレシピを教えてくれますか？」と聞いてみてください。答えはNoのはずです。新ラーメン学校では、現在営業中の「西尾久さんご」で実際にお客様に提供しているレシピのすべてを受講生に公開し、完全に伝授します。一般的な製法や基本レシピを教えるにとどまる他校とは、出発点がまったく異なります。',
  },
  {
    icon: Utensils,
    subtitle: "",
    title: "現役店主による直接指導",
    description:
      "講師は開業4年目でWeb評価地域1番店を達成した代表・羽田太志本人です。教科書的な知識ではなく、毎日の営業で磨き続けている現場の判断力と技術を直接学ぶことができます。大人数のスクールでは得られない、最大4組の少人数制だからこそ実現する密度の高い指導が特徴です。",
  },
  {
    icon: LineChart,
    subtitle: "",
    title: "レシピだけでなく経営の全体像を教える",
    description:
      "ラーメンの作り方を学ぶだけでは、店は続きません。新ラーメン学校では、マインドセット、マーケティングの基礎、事業計画の作成方法、銀行への融資申請、原価計算まで「ラーメン屋として生き残るために必要なことの全体像」を5日間で伝えます。卒業生には新商品の値段を入力するだけで1杯あたりの原価が算出できるオリジナル原価計算ツールも提供し、開業後の実務ですぐに活用できます。",
  },
  {
    icon: Shield,
    subtitle: "",
    title: "開業後もつづく伴走支援",
    description:
      '5日間のカリキュラムで終わりではありません。開業後も運営に関する相談対応やフォローアップ支援を行い、受講生が目的地に到達するまで伴走し続けます。「オープンするだけではなく、継続するには何が大切か」まで見据えた支援体制が、新ラーメン学校の根幹です。',
  },
];

export default function ReasonsSection() {
  return (
    <section
      className="bg-primary-50"
      style={{ padding: "var(--space-section) 0" }}
    >
      <div className="mx-auto max-w-[var(--container-wide)] px-6">
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
            この学校が選ばれる理由
          </h2>
          <p className="mt-4 max-w-[40rem] text-lg leading-relaxed text-neutral-600">
            「レシピを教えてくれるラーメン学校」は他にもあります。しかし、営業中の店舗の&ldquo;本物のレシピ&rdquo;を教えるスクールは、ここだけです。
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {reasons.map((reason, i) => (
            <ScrollReveal key={reason.title} delay={i * 80}>
              <div
                className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                style={{ transitionDuration: "var(--duration-base)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                    <reason.icon className="h-5 w-5" />
                  </div>
                  {reason.subtitle && (
                    <span className="rounded-full bg-primary-600 px-3 py-0.5 text-xs font-semibold text-white">
                      {reason.subtitle}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-neutral-900">
                  {reason.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-neutral-600">
                  {reason.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-10 text-center">
          <Link
            href="/school#reasons"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800"
          >
            選ばれる理由をもっと見る
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
