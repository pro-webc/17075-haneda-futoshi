import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function ContactCtaSection() {
  return (
    <section
      className="bg-primary-800"
      style={{ padding: "var(--space-section) 0 var(--space-section-sm)" }}
    >
      <div className="mx-auto max-w-[var(--container-narrow)] px-6 text-center">
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            お問い合わせ・受講申込
          </h2>
          <p className="mx-auto mt-4 max-w-[32rem] text-base leading-relaxed text-white/80">
            新ラーメン学校への受講申込・ご質問は、お電話またはお問い合わせフォームにて承ります。まずはお気軽にご連絡ください。
          </p>
        </ScrollReveal>

        {/* Phone section */}
        <ScrollReveal className="mt-12">
          <p className="mx-auto max-w-[32rem] text-base leading-relaxed text-white/70">
            受講のお申し込みはお電話にて承っております。代表・羽田太志が直接お話を伺います。カリキュラムの内容、受講の条件、スケジュールなど、どのようなご質問でもお気軽にお問い合わせください。
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <Phone className="h-6 w-6 text-primary-300" />
            <a
              href="tel:09088091147"
              className="text-3xl font-bold tracking-wider text-white transition-colors hover:text-primary-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-800"
            >
              <span className="whitespace-nowrap">090-8809-1147</span>
            </a>
          </div>
          <p className="mt-3 text-sm text-white/50">
            ※受付開始: <span className="whitespace-nowrap">2026年5月</span>予定。受付曜日・時間帯は受付開始時にこのページで掲載いたします。
          </p>

          <a
            href="tel:09088091147"
            className="mt-8 inline-flex h-14 w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-white text-base font-semibold text-primary-800 transition-all hover:-translate-y-0.5 hover:bg-neutral-100 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-800 active:scale-[0.98] sm:w-auto sm:px-10"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            <Phone className="h-5 w-5" />
            <span className="whitespace-nowrap">お電話で申し込む</span>
          </a>
        </ScrollReveal>

        {/* Divider */}
        <div className="mx-auto mt-10 h-px w-16 bg-white/20" />

        {/* Form section */}
        <ScrollReveal className="mt-10">
          <p className="mx-auto max-w-[32rem] text-base leading-relaxed text-white/70">
            お電話が難しい場合や一般的なご質問は、お問い合わせフォームもご利用いただけます。内容を確認のうえ、折り返しご連絡いたします。
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-white/30 px-8 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-800 active:scale-[0.98]"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            <span className="whitespace-nowrap">お問い合わせフォームへ</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
