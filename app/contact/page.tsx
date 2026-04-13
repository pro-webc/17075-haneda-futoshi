import { Phone } from "lucide-react";
import SubHero from "@/components/SubHero";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <SubHero
        title="お問い合わせ"
        subtitle="新ラーメン学校に関するお問い合わせはこちら"
        imageAlt="お問い合わせ - 新ラーメン学校"
      />

      {/* Phone CTA */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6 text-center">
          <ScrollReveal>
            <Phone className="mx-auto h-10 w-10 text-primary-500" />
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-neutral-900">
              電話での受講申込
            </h2>
            <p className="mt-4 text-base text-neutral-600">
              <span className="whitespace-nowrap">5月</span>
              より電話受付を開始します。
            </p>
            <p className="mt-6 text-3xl font-bold text-neutral-400">
              <span className="whitespace-nowrap">5月より受付開始</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Schedule */}
      <section
        className="bg-neutral-100"
        style={{ padding: "var(--space-section-sm) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              受付スケジュール
            </h2>
          </ScrollReveal>
          <ScrollReveal className="mt-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  month: "2025年6月",
                  status: "受付中",
                  statusColor: "bg-success text-white",
                },
                {
                  month: "2025年7月",
                  status: "受付中",
                  statusColor: "bg-success text-white",
                },
                {
                  month: "2025年8月",
                  status: "準備中",
                  statusColor: "bg-neutral-300 text-neutral-700",
                },
              ].map((item) => (
                <div
                  key={item.month}
                  className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm"
                >
                  <span className="text-base font-medium text-neutral-900">
                    {item.month}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${item.statusColor}`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-narrow)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              フォームでのお問い合わせ
            </h2>
            <p className="mt-2 text-base text-neutral-600">
              ご質問・ご相談がございましたら、お気軽にお問い合わせください。
            </p>
          </ScrollReveal>
          <ScrollReveal className="mt-8">
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
