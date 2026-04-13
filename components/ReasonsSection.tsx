import Link from "next/link";
import {
  Utensils,
  FlaskConical,
  LineChart,
  Shield,
  ArrowRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    icon: Utensils,
    title: "営業中店舗のレシピ完全伝授",
    description:
      "現在営業中の店舗で実際に使用しているレシピを、一切出し惜しみなくお伝えします。机上の空論ではない、生きた技術です。",
  },
  {
    icon: FlaskConical,
    title: "素材から1杯を実作する実践型",
    description:
      "素材の選定、仕込み、調理、盛り付けまで。実際に手を動かし、頭と体で覚える実践的なカリキュラムです。",
  },
  {
    icon: LineChart,
    title: "レシピだけでなく経営全体を教える",
    description:
      "おいしいラーメンを作るだけでは店は続きません。事業計画、融資、原価計算、店舗運営まで、経営者として必要な知識を網羅します。",
  },
  {
    icon: Shield,
    title: "秘密保持契約による信頼担保",
    description:
      "公開するレシピの価値を守るため、受講者との間で秘密保持契約を締結。真剣に学ぶ方だけが参加できる環境を整えています。",
  },
];

export default function ReasonsSection() {
  return (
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

        <div className="mt-12 flex flex-col gap-12">
          {reasons.map((reason, i) => (
            <ScrollReveal key={reason.title} delay={i * 60}>
              <div className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <reason.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-neutral-600">
                    {reason.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-10">
          <Link
            href="/school"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
          >
            詳しく見る
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
