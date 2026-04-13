import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const companyData = [
  { label: "屋号", value: "西尾久さんご" },
  { label: "代表者", value: "羽田太志" },
  { label: "所在地", value: "東京都荒川区西尾久" },
  { label: "設立", value: "2021年" },
];

export default function CompanyOverviewSection() {
  return (
    <section
      className="bg-neutral-100"
      style={{ padding: "var(--space-section-sm) 0" }}
    >
      <div className="mx-auto max-w-[var(--container-content)] px-6">
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
            会社概要
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mt-8">
          <dl
            className="grid gap-x-8 gap-y-4"
            style={{ gridTemplateColumns: "10rem 1fr" }}
          >
            {companyData.map((item) => (
              <div key={item.label} className="contents">
                <dt className="text-sm text-neutral-500">{item.label}</dt>
                <dd className="text-base text-neutral-900">{item.value}</dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>

        <ScrollReveal className="mt-8 flex gap-6">
          <Link
            href="/company"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
          >
            詳しく見る
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/company#access"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
          >
            アクセス
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
