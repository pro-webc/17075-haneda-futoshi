import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import BlogArticles from "@/components/BlogArticles";
import ContactCtaSection from "@/components/ContactCtaSection";

export default function BlogPage() {
  return (
    <>
      {/* ─── 1. Hero ─── */}
      <PageHero
        title="代表コラム"
        subtitle="ラーメン業界の裏側、開業のリアル、経営の考え方。代表・羽田太志が率直に発信します。"
        location="東京都荒川区西尾久"
        breadcrumbs={[
          { label: "TOP", href: "/" },
          { label: "代表コラム" },
        ]}
        imageAlt="代表コラム - 西尾久さんご厨房全体の風景"
      />

      {/* ─── 2. 記事一覧 + カテゴリナビ ─── */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-wide)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              記事一覧
            </h2>
            <p className="mt-3 max-w-[40rem] text-base leading-relaxed text-neutral-600">
              代表・<span className="whitespace-nowrap">羽田太志</span>
              がラーメン業界の裏側、開業のリアル、経営の考え方を率直に綴るコラムです。スクールでは伝えきれない知見や日々の気づきを、開業を志す方に向けてお届けします。
            </p>
          </ScrollReveal>

          <div className="mt-10">
            <BlogArticles />
          </div>
        </div>
      </section>

      {/* ─── 4. 新ラーメン学校への案内 ─── */}
      <section className="bg-primary-50" style={{ padding: "var(--space-section-sm) 0" }}>
        <div className="mx-auto max-w-[var(--container-content)] px-6 text-center">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              コラムを読んで興味を持った方へ
            </h2>
            <p className="mx-auto mt-4 max-w-[36rem] text-base leading-relaxed text-neutral-600">
              代表コラムで発信している内容は、新ラーメン学校の
              <span className="whitespace-nowrap">5日間</span>
              のカリキュラムのほんの一部です。レシピの全公開、調理実技、事業計画の作成まで、開業に必要なすべてを直接学びたい方は、新ラーメン学校の詳細をご覧ください。
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/school"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-3xl bg-primary-600 px-8 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg active:scale-[0.98]"
                style={{ transitionDuration: "var(--duration-fast)" }}
              >
                <span className="whitespace-nowrap">
                  新ラーメン学校の詳細を見る
                </span>
              </Link>
              <a
                href="tel:09088091147"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-3xl border-2 border-primary-600 px-8 text-sm font-semibold text-primary-700 transition-all hover:-translate-y-0.5 hover:bg-primary-50 active:scale-[0.98]"
                style={{ transitionDuration: "var(--duration-fast)" }}
              >
                <Phone className="h-4 w-4" />
                <span className="whitespace-nowrap">
                  お電話で受講を申し込む
                </span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── 5. CTA ─── */}
      <ContactCtaSection />
    </>
  );
}
