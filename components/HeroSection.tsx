import Link from "next/link";
import ImagePlaceholder from "./ImagePlaceholder";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[clamp(32rem,70dvh,50rem)] items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="hero-bg-animate absolute inset-0">
        <ImagePlaceholder
          alt="海老あたま調理風景 - 職人の手仕事"
          fill
          className="object-cover"
        />
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.01_200/0.7)] via-[oklch(0.15_0.01_200/0.5)] to-[oklch(0.15_0.01_200/0.35)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[var(--container-content)] px-6 py-24 text-center">
        <h1
          className="hero-title-animate text-4xl font-bold text-white"
          style={{ lineHeight: 1.08, letterSpacing: "-0.02em" }}
        >
          ラーメン屋が教えたくない事を
          <br />
          教える学校
        </h1>
        <p className="hero-sub-animate mx-auto mt-6 max-w-[36rem] text-lg text-white/90">
          <span className="whitespace-nowrap">60歳</span>
          ・未経験からの開業で
          <span className="whitespace-nowrap">地域1番店</span>。
          <br className="hidden sm:inline" />
          その全てを、
          <span className="whitespace-nowrap">5日間</span>
          で伝える。
        </p>
        <div className="hero-cta-animate mt-10">
          <Link
            href="/school"
            className="inline-flex h-14 items-center rounded-xl bg-primary-600 px-8 text-lg font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg active:scale-[0.98]"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            新ラーメン学校を見る
          </Link>
        </div>
      </div>
    </section>
  );
}
