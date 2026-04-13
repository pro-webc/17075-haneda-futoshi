import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[clamp(32rem,70dvh,50rem)] items-center overflow-hidden">
      {/* Background image */}
      <div className="hero-bg-animate absolute inset-0">
        <ImagePlaceholder
          alt="調理風景"
          fill
          className="object-cover"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.01_200/0.7)] via-[oklch(0.15_0.01_200/0.5)] to-[oklch(0.15_0.01_200/0.35)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[var(--container-content)] px-6 py-28 md:py-36">
        <p className="hero-title-animate text-sm font-semibold tracking-widest text-primary-200 md:text-base">
          新ラーメン学校
        </p>
        <h1
          className="hero-title-animate mt-4 text-3xl font-bold text-white md:text-4xl"
          style={{ lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          教えたくない事を教える
        </h1>
        <p className="hero-sub-animate mt-6 max-w-[40rem] text-base leading-relaxed text-white/85 md:text-lg">
          ラーメン屋が教えたくない事を教える学校&ensp;&#8213;&ensp;現役店主が営業中店舗のレシピから経営ノウハウまで、開業の全てを伝授する<span className="whitespace-nowrap">5日間</span>集中スクール
        </p>
        <p className="hero-sub-animate mt-4 text-sm text-white/50">
          東京都荒川区西尾久
        </p>

        <div className="hero-cta-animate mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary-600 px-8 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-500 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 active:scale-[0.98]"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            <Phone className="h-5 w-5" />
            <span className="whitespace-nowrap">お電話で受講を申し込む</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border-2 border-white/30 px-8 text-base font-semibold text-white/90 transition-all hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 active:scale-[0.98]"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            <span className="whitespace-nowrap">お問い合わせフォームへ</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
