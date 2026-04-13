"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import ImagePlaceholder from "./ImagePlaceholder";

/* ---------- data ---------- */

type CategoryId =
  | "all"
  | "thoughts"
  | "curriculum"
  | "opening"
  | "mgmt-thinking"
  | "mgmt-knowledge";

const categories: { id: CategoryId; label: string; color: string }[] = [
  { id: "all", label: "すべて", color: "bg-neutral-600" },
  { id: "thoughts", label: "代表の想い", color: "bg-primary-600" },
  { id: "curriculum", label: "カリキュラム", color: "bg-[#2D9F6F]" },
  { id: "opening", label: "開業の知識", color: "bg-[#D4842A]" },
  { id: "mgmt-thinking", label: "経営の考え方", color: "bg-[#7B5EA7]" },
  { id: "mgmt-knowledge", label: "経営の知識", color: "bg-[#1A8A8A]" },
];

const articles: {
  title: string;
  category: CategoryId;
  categoryLabel: string;
  date: string;
  excerpt: string;
  imageAlt: string;
}[] = [
  {
    title:
      "自己紹介 \u2015 60歳で飲食未経験からラーメン店を始めた理由",
    category: "thoughts",
    categoryLabel: "代表の想い",
    date: "2026年5月（予定）",
    excerpt:
      "定年退職の日に「自分の手でラーメン屋をやりたい」と決意してから開業に至るまでの経緯を語ります。なぜラーメンだったのか、周囲の反対をどう乗り越えたのか、最初の一歩を踏み出した日のことを振り返ります。飲食業の経験がゼロの状態から始めた理由と、その判断に至るまでの葛藤を率直に綴った、代表コラムの第1回目です。",
    imageAlt: "代表ポートレート - 自己紹介記事",
  },
  {
    title:
      "新ラーメン学校で学べること \u2015 5日間に凝縮した開業の全知識",
    category: "curriculum",
    categoryLabel: "カリキュラム",
    date: "2026年5月（予定）",
    excerpt:
      "レシピの実技だけではない5日間の中身を、カリキュラム設計者である代表本人が解説します。なぜ1日目にマインドセットの授業を入れたのか、なぜ4日目に事業計画と融資の話をするのか。各日のテーマの意図と、5日間を通して受講生に何を持ち帰ってもらいたいのかを、カリキュラム構成の裏側まで含めて詳しく語ります。",
    imageAlt: "厨房での調理実習風景 - カリキュラム記事",
  },
  {
    title:
      "レシピ公開は是か非か \u2015 ラーメン業界の常識を覆す決断",
    category: "thoughts",
    categoryLabel: "代表の想い",
    date: "2026年5月（予定）",
    excerpt:
      "「営業中の店舗のレシピを教える」という、ラーメン業界の常識に反する選択をした理由を語ります。なぜ企業秘密であるレシピを公開してまでラーメン学校を開くのか。競合が増えるリスクをどう考えているのか。この決断の背景にある覚悟と信念を、包み隠さず綴ります。",
    imageAlt: "魚貝系ラーメン完成品 - レシピ公開記事",
  },
  {
    title:
      "退職金の半分を失わないために \u2015 開業前に知っておくべき3つのこと",
    category: "opening",
    categoryLabel: "開業の知識",
    date: "2026年6月（予定）",
    excerpt:
      "ラーメン店の開業で失敗する人に共通する3つのパターンと、その回避策をまとめました。第一に事業計画の甘さ、第二に資金計画の楽観、第三に味の客観的評価の欠如。代表自身が開業準備で犯しかけた失敗と、それをどう修正したかの実体験を交えながら、開業前に必ず押さえておくべきポイントを具体的に解説します。",
    imageAlt: "店舗外観 - 開業知識記事",
  },
  {
    title:
      "なぜ「小さなラーメン店」なのか \u2015 個人店の強みと生存戦略",
    category: "mgmt-thinking",
    categoryLabel: "経営の考え方",
    date: "2026年6月（予定）",
    excerpt:
      "新ラーメン学校が「小さなラーメン店の独立開業」を対象としている理由を解説します。大型店舗やチェーン展開ではなく、カウンター席のみの小さな個人店を目指すべき理由。固定費の抑制、品質管理のしやすさ、お客様との距離感。小さいからこそ実現できる強みと、個人店が大手に負けない生存戦略を、代表の経験に基づいて語ります。",
    imageAlt: "店内カウンター風景 - 経営記事",
  },
  {
    title:
      "ラーメン店の原価計算 \u2015 1杯あたりの利益を正確に把握する方法",
    category: "mgmt-knowledge",
    categoryLabel: "経営の知識",
    date: "2026年7月（予定）",
    excerpt:
      "ラーメン1杯の原価率を正しく計算する方法を、代表が実際に使っているオリジナル原価計算ツールを例に解説します。食材ごとの単価の出し方、ロス率の考え方、目標原価率の設定方法。「なんとなく値段を決める」から「数字で判断する」への転換が、ラーメン店の収益を根本から変えることを、具体的な数値例を交えてお伝えします。",
    imageAlt: "食材写真 - 原価計算記事",
  },
];

function getCategoryColor(categoryId: CategoryId): string {
  return (
    categories.find((c) => c.id === categoryId)?.color ?? "bg-neutral-600"
  );
}

/* ---------- component ---------- */

export default function BlogArticles() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");

  const filtered =
    activeCategory === "all"
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_14rem]">
      {/* Main: article grid */}
      <div>
        {/* Mobile: horizontal tab bar */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeCategory === cat.id
                  ? "bg-primary-600 text-white"
                  : "bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
              }`}
              style={{ transitionDuration: "var(--duration-fast)" }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {filtered.map((article, i) => (
            <ScrollReveal key={article.title} delay={i * 60}>
              <article
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                style={{ transitionDuration: "var(--duration-base)" }}
              >
                <div className="grid sm:grid-cols-[0.35fr_0.65fr]">
                  {/* Thumbnail */}
                  <ImagePlaceholder
                    alt={article.imageAlt}
                    className="aspect-[3/2] w-full object-cover sm:aspect-auto sm:h-full"
                    width={240}
                    height={160}
                  />
                  {/* Text */}
                  <div className="p-5">
                    <span
                      className={`inline-block rounded px-2 py-0.5 text-[11px] font-bold text-white ${getCategoryColor(article.category)}`}
                    >
                      {article.categoryLabel}
                    </span>
                    <h3 className="mt-2 text-base font-semibold leading-snug text-neutral-900 transition-colors group-hover:text-primary-600">
                      {article.title}
                    </h3>
                    <time className="mt-1.5 block text-xs text-neutral-500">
                      {article.date}
                    </time>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-600">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-neutral-500">
            該当するカテゴリの記事はまだありません。
          </p>
        )}
      </div>

      {/* Sidebar: category nav (desktop) */}
      <aside className="hidden lg:block">
        <div className="sticky top-28 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-sm font-bold text-neutral-900">
            カテゴリから探す
          </h3>
          <p className="mt-1 text-xs text-neutral-500">
            読みたいテーマからコラムを探せます。
          </p>
          <nav className="mt-4 space-y-1.5">
            {categories.map((cat) => {
              const count =
                cat.id === "all"
                  ? articles.length
                  : articles.filter((a) => a.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    activeCategory === cat.id
                      ? "bg-primary-50 font-semibold text-primary-700"
                      : "text-neutral-600 hover:bg-neutral-100"
                  }`}
                  style={{ transitionDuration: "var(--duration-fast)" }}
                >
                  <span className="flex items-center gap-2">
                    {cat.id !== "all" && (
                      <span
                        className={`h-2 w-2 rounded-full ${cat.color}`}
                      />
                    )}
                    {cat.label}
                  </span>
                  <span className="text-xs text-neutral-400">{count}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </div>
  );
}
