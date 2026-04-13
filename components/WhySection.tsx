import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

export default function WhySection() {
  return (
    <section
      className="bg-neutral-50"
      style={{ padding: "var(--space-section) 0" }}
    >
      <div className="mx-auto grid max-w-[var(--container-content)] items-center gap-12 px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <ScrollReveal>
          <p className="mb-4 text-sm font-semibold tracking-wider text-primary-600">
            代表の想い
          </p>
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-neutral-900">
            失敗の原因は、
            <br />
            すべて
            <span className="whitespace-nowrap">準備不足</span>
            だった
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-700">
            <p>
              私は
              <span className="whitespace-nowrap">60歳</span>
              で、飲食業の経験ゼロからラーメン店を開業しました。
              定年退職後の第二の人生を賭けた挑戦でしたが、事前に徹底的に準備をしたことで、
              <span className="whitespace-nowrap">4年目</span>
              にはWeb評価
              <span className="whitespace-nowrap">地域1番店</span>
              にまでなりました。
            </p>
            <p>
              しかし、飲食業の開業は甘くありません。ラーメンは気軽な食べ物だからこそ、
              開業を目指す方は多いですが、その多くが失敗してしまいます。
              退職金を失い、残りの人生設計が大きく狂ってしまう方もいます。
            </p>
            <p>
              失敗の原因は、すべて準備不足。私自身の経験から得た全てを伝え、
              あなたが目的地に到達するまでの伴走者になりたい。
              それが、新ラーメン学校を始めた理由です。
            </p>
          </div>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
          >
            代表紹介・想いを読む
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        <ScrollReveal delay={100} className="hidden lg:block">
          <ImagePlaceholder
            alt="代表 羽田太志 - 調理風景"
            className="aspect-[4/5] w-full rounded-2xl object-cover"
            width={600}
            height={750}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
