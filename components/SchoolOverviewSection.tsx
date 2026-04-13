import Link from "next/link";
import { BookOpen, ChefHat, Calculator, ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const cards = [
  {
    icon: BookOpen,
    title: "座学",
    description:
      "マインドセット・事業計画・融資獲得まで、開業に必要な知識を体系的に学びます。",
    imageAlt: "座学 - 事業計画の作成",
  },
  {
    icon: ChefHat,
    title: "実技",
    description:
      "営業中店舗のレシピを完全伝授。素材の選定から1杯の完成まで、実際に手を動かして習得します。",
    imageAlt: "チャーシュー丼 - 実技の成果",
  },
  {
    icon: Calculator,
    title: "経営",
    description:
      "原価計算・継続運営のノウハウ。長く愛される店を作るための経営の基礎を身につけます。",
    imageAlt: "ひしこイワシ - 素材へのこだわり",
  },
];

export default function SchoolOverviewSection() {
  return (
    <section
      className="bg-neutral-100"
      style={{ padding: "var(--space-section) 0" }}
    >
      <div className="mx-auto max-w-[var(--container-wide)] px-6">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              <span className="whitespace-nowrap">5日間</span>
              で、開業の全てを学ぶ
            </h2>
            <p className="mt-4 text-base text-neutral-600">
              座学・実技・経営の
              <span className="whitespace-nowrap">3本柱</span>
              で、独立開業に必要な実践的スキルを凝縮して提供します。
            </p>
          </div>
        </ScrollReveal>

        <div
          className="mt-12 grid gap-[var(--space-gutter)]"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(18rem, 1fr))",
          }}
        >
          {cards.map((card, i) => (
            <ScrollReveal key={card.title} delay={i * 80}>
              <div
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                style={{ transitionDuration: "var(--duration-base)" }}
              >
                <ImagePlaceholder
                  alt={card.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                  width={600}
                  height={375}
                />
                <div className="p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {card.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-10 text-center">
          <p className="mb-4 text-base text-neutral-600">
            <span className="whitespace-nowrap">1組38万円</span> ・
            月1回開催 ・ 最大
            <span className="whitespace-nowrap">4組</span>
            の少人数制
          </p>
          <Link
            href="/school"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
          >
            カリキュラム詳細を見る
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
