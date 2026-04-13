import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const companyData: { label: string; value: string; href?: string }[] = [
  { label: "会社名（屋号）", value: "西尾久さんご" },
  { label: "代表者", value: "羽田太志" },
  { label: "所在地", value: "東京都荒川区西尾久7-1-10" },
  { label: "設立", value: "2022年1月" },
  {
    label: "事業内容",
    value: "ラーメン店「西尾久さんご」の運営 / 新ラーメン学校の運営",
  },
  { label: "電話番号", value: "090-8809-1147", href: "tel:09088091147" },
  { label: "メール", value: "aqua.fresca007@gmail.com", href: "mailto:aqua.fresca007@gmail.com" },
];

export default function CompanyOverviewSection() {
  return (
    <section
      className="bg-white"
      style={{ padding: "var(--space-section-sm) 0" }}
    >
      <div className="mx-auto max-w-[var(--container-content)] px-6">
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
            会社概要
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            新ラーメン学校を運営する「西尾久さんご」の基本情報です。
          </p>
        </ScrollReveal>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <ScrollReveal>
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm">
              <dl className="divide-y divide-neutral-200">
                {companyData.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-1 px-6 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
                  >
                    <dt className="text-sm font-medium text-neutral-500">
                      {item.label}
                    </dt>
                    <dd className="text-base text-neutral-900">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-primary-600 underline decoration-primary-200 transition-colors hover:text-primary-800 hover:decoration-primary-400"
                          style={{ transitionDuration: "var(--duration-fast)" }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/company"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-50 px-6 py-3 text-sm font-semibold text-primary-700 transition-all hover:bg-primary-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 active:scale-[0.98]"
                style={{ transitionDuration: "var(--duration-fast)" }}
              >
                会社情報の詳細を見る
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/company#access"
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-6 py-3 text-sm font-semibold text-neutral-700 transition-all hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 active:scale-[0.98]"
                style={{ transitionDuration: "var(--duration-fast)" }}
              >
                アクセスを確認する
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <ImagePlaceholder
              alt="店舗外観"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
              width={600}
              height={450}
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
