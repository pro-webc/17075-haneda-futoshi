import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const articles = [
  {
    title: "開業前に知っておきたい原価計算の基本",
    date: "2025.04.10",
    excerpt:
      "ラーメン1杯あたりの原価をどう考えるか。利益を出し続けるための計算方法を解説します。",
    imageAlt: "原価計算の基本",
  },
  {
    title: "素材選びで味の8割が決まる理由",
    date: "2025.04.03",
    excerpt:
      "良い素材を見極める目を養うことが、おいしいラーメンを作る第一歩です。",
    imageAlt: "素材選びの重要性",
  },
  {
    title: "融資を勝ち取る事業計画書の書き方",
    date: "2025.03.25",
    excerpt:
      "金融機関が見るポイントを押さえた、説得力のある事業計画書の作成方法。",
    imageAlt: "事業計画書の作成",
  },
];

export default function BlogPreviewSection() {
  return (
    <section
      className="bg-neutral-50"
      style={{ padding: "var(--space-section) 0" }}
    >
      <div className="mx-auto max-w-[var(--container-wide)] px-6">
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
            代表のコラム
          </h2>
        </ScrollReveal>

        <div
          className="mt-10 grid gap-[var(--space-gutter)]"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(20rem, 1fr))",
          }}
        >
          {articles.map((article, i) => (
            <ScrollReveal key={article.title} delay={i * 80}>
              <Link
                href="/blog"
                className="group block overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                style={{ transitionDuration: "var(--duration-base)" }}
              >
                <ImagePlaceholder
                  alt={article.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                  width={600}
                  height={375}
                />
                <div className="p-6">
                  <time className="text-xs text-neutral-500">
                    {article.date}
                  </time>
                  <h3 className="mt-2 text-lg font-semibold text-neutral-900 transition-colors group-hover:text-primary-600">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
          >
            すべての記事を見る
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
