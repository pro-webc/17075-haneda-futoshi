import Link from "next/link";
import { Phone } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function ContactCtaSection() {
  return (
    <section
      className="bg-neutral-50"
      style={{ padding: "var(--space-section) 0 var(--space-section-sm)" }}
    >
      <div className="mx-auto max-w-[var(--container-content)] px-6 text-center">
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
            受付開始までもうしばらくお待ちください
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-neutral-600">
            <span className="whitespace-nowrap">5月</span>
            より電話受付を開始します。
            それまでの間、フォームでの事前お問い合わせを承っております。
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-8 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3 text-neutral-500">
            <Phone className="h-8 w-8 text-primary-400" />
            <span className="text-2xl font-bold text-neutral-400">
              <span className="whitespace-nowrap">5月より受付開始</span>
            </span>
          </div>

          <div className="h-px w-16 bg-neutral-200" />

          <Link
            href="/contact"
            className="inline-flex h-14 items-center rounded-xl bg-primary-600 px-8 text-lg font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg active:scale-[0.98]"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            フォームでお問い合わせ
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
