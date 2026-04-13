import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const specs = [
  { label: "受講期間", value: "5日間の集中カリキュラム" },
  { label: "開催頻度", value: "月1回" },
  { label: "定員", value: "1回あたり最大4組（少人数制）" },
  { label: "受講料", value: "1組 38万円（夫婦参加も1組扱い）" },
  { label: "講師", value: "代表・羽田太志が全日程を直接指導" },
  { label: "対象", value: "小さなラーメン店の独立開業を目指す方" },
];

export default function SchoolOverviewSection() {
  return (
    <section
      className="bg-white"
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
            <div className="space-y-4 text-base leading-relaxed text-neutral-700">
              <p>
                新ラーメン学校は、趣味や体験目的ではなく「本気で自分の店を持ちたい方」に向けて設計された短期集中型のカリキュラムを提供しています。<span className="whitespace-nowrap">月1回</span>開催、<span className="whitespace-nowrap">1回あたり最大4組</span>の少人数制で、<span className="whitespace-nowrap">5日間</span>を通して同じメンバーとともに学びます。
              </p>
              <p>
                最大の特徴は、今現在営業しているラーメン店「西尾久さんご」のレシピを完全に伝授すること。一般的な製法や基礎レシピにとどまる他のスクールとは一線を画し、素材の選定から仕込み、<span className="whitespace-nowrap">1杯</span>のラーメンが完成するまでの全工程を受講生自身の手で実作し、自分の舌で味を確かめます。さらにレシピだけでなく、マインドセット、事業計画の作成、融資の受け方、原価計算まで、ラーメン店を開業し継続運営するために必要な知識のすべてを<span className="whitespace-nowrap">5日間</span>に凝縮して伝えます。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <ImagePlaceholder
              alt="受講風景"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
              width={600}
              height={450}
            />
          </ScrollReveal>
        </div>

        {/* Spec table */}
        <ScrollReveal className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm">
            <dl className="divide-y divide-neutral-200">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid gap-1 px-6 py-4 sm:grid-cols-[10rem_1fr] sm:gap-8"
                >
                  <dt className="text-sm font-medium text-neutral-500">
                    {spec.label}
                  </dt>
                  <dd className="text-base text-neutral-900">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-10 text-center">
          <Link
            href="/school"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-8 py-3.5 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 active:scale-[0.98]"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            カリキュラム・料金の詳細を見る
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
