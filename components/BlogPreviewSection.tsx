import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const articles = [
  {
    title: "自己紹介 ― 60歳で飲食未経験からラーメン店を始めた理由",
    excerpt:
      "定年退職の日から開業を決意するまでの経緯。なぜラーメン店だったのか、最初の一歩を踏み出した日のことを語ります。",
    imageAlt: "代表写真",
  },
  {
    title: "新ラーメン学校で学べること ― 5日間に凝縮した開業の全知識",
    excerpt:
      "レシピ伝授だけではない5日間の中身。マインドセットから融資、原価計算まで、なぜこのカリキュラム構成にしたのかを解説します。",
    imageAlt: "食材・調理風景",
  },
  {
    title: "レシピ公開は是か非か ― ラーメン業界の常識を覆す決断",
    excerpt:
      "「営業中の店舗のレシピを教える」という業界の常識に反する選択。なぜその決断に至ったのか、その覚悟と信念について。",
    imageAlt: "ラーメン",
  },
];

export default function BlogPreviewSection() {
  return (
    <section
      className="bg-neutral-100"
      style={{ padding: "var(--space-section) 0" }}
    >
      <div className="mx-auto max-w-[var(--container-wide)] px-6">
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
            代表コラム
          </h2>
          <p className="mt-4 max-w-[40rem] text-base leading-relaxed text-neutral-600">
            代表・羽田太志が、ラーメン業界の裏側、開業のリアル、経営の考え方を率直に発信しています。スクールでは伝えきれない知見や日々の気づきをお届けします。
          </p>
        </ScrollReveal>

        <div
          className="mt-10 grid gap-[var(--space-gutter)]"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(18rem, 1fr))",
          }}
        >
          {articles.map((article, i) => (
            <ScrollReveal key={article.title} delay={i * 80}>
              <Link
                href="/blog"
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                style={{ transitionDuration: "var(--duration-base)" }}
              >
                <ImagePlaceholder
                  alt={article.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                  width={600}
                  height={375}
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold leading-snug text-neutral-900 transition-colors group-hover:text-primary-600">
                    {article.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600">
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
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800"
          >
            記事一覧を見る
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
