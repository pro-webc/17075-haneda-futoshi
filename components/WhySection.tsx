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
      <div className="mx-auto grid max-w-[var(--container-content)] items-start gap-12 px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <ScrollReveal>
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-neutral-900">
            なぜこの学校が存在するのか
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-primary-700">
            飲食業の経験ゼロ、<span className="whitespace-nowrap">60歳</span>からの挑戦。<span className="whitespace-nowrap">地域No.1</span>のラーメン店をつくり上げた代表が、同じ志を持つあなたに伝えたいことがあります。
          </p>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-700">
            <p>
              <span className="whitespace-nowrap">2022年1月</span>、代表の羽田太志は<span className="whitespace-nowrap">60歳</span>の定年退職を機に、飲食業の経験がまったくない状態からラーメン店「西尾久さんご」を開業しました。開業までの道のりは試行錯誤の連続で、何をどの順番で準備すべきかを教えてくれる人はどこにもいませんでした。インターネットで「ラーメン 開業」と検索しても、見つかるのは厨房機器メーカーの広告や、一般的な基礎知識を扱うスクールばかり。実際に店を経営し、毎日お客様に一杯を提供している現役の店主が、自身のレシピや経営判断のすべてを包み隠さず教える場は、どこにも存在しませんでした。
            </p>
            <p>
              「退職金の半分を失ってしまう人も少なくない。失敗の原因は、すべて準備不足にある」。<span className="whitespace-nowrap">4年間</span>の現場経験から身をもって得たこの確信こそが、新ラーメン学校を開校する原動力です。ラーメンは日本人にとって最も身近な食べ物のひとつだからこそ開業を目指す人は後を絶ちませんが、十分な準備がないまま一歩を踏み出し、志半ばで店を閉じるケースが非常に多いのが現実です。羽田は、自身が積み上げた全経験と全ノウハウを惜しみなく伝え、開業を志す一人ひとりの「伴走者」であり続けることを決意しました。生徒が目的地に到達するまで支え続ける。それが新ラーメン学校の揺るがない使命です。
            </p>
          </div>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-50 px-6 py-3 text-sm font-semibold text-primary-700 transition-all hover:bg-primary-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 active:scale-[0.98]"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            代表の想いとストーリーを読む
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <ImagePlaceholder
            alt="代表ポートレート"
            className="aspect-[4/5] w-full rounded-2xl object-cover"
            width={600}
            height={750}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
