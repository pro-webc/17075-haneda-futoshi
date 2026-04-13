import SubHero from "@/components/SubHero";
import ScrollReveal from "@/components/ScrollReveal";
import ContactCtaSection from "@/components/ContactCtaSection";

const companyInfo = [
  { label: "屋号", value: "西尾久さんご" },
  { label: "代表者", value: "羽田太志" },
  { label: "所在地", value: "東京都荒川区西尾久" },
  { label: "設立", value: "2021年" },
  { label: "電話番号", value: "5月より受付開始" },
  {
    label: "事業内容",
    value: "ラーメン店の運営、ラーメン開業スクールの運営",
  },
];

export default function CompanyPage() {
  return (
    <>
      <SubHero
        title="会社概要"
        subtitle="西尾久さんご / 新ラーメン学校"
        imageAlt="会社概要 - 西尾久さんご店舗"
      />

      {/* Company info */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              会社情報
            </h2>
          </ScrollReveal>
          <ScrollReveal className="mt-8">
            <dl
              className="grid gap-x-8 gap-y-5"
              style={{ gridTemplateColumns: "10rem 1fr" }}
            >
              {companyInfo.map((item) => (
                <div key={item.label} className="contents">
                  <dt className="text-sm font-medium text-neutral-500">
                    {item.label}
                  </dt>
                  <dd className="text-base text-neutral-900">{item.value}</dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </section>

      {/* Access */}
      <section
        id="access"
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-wide)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              アクセス
            </h2>
          </ScrollReveal>
          <ScrollReveal className="mt-8">
            <div className="overflow-hidden rounded-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3238.8!2d139.745!3d35.752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDQ1JzA3LjIiTiAxMznCsDQ0JzQyLjAiRQ!5e0!3m2!1sja!2sjp!4v1"
                className="h-[400px] w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="西尾久さんご アクセスマップ"
              />
            </div>
            <div className="mt-6 text-base text-neutral-700">
              <p className="font-medium">
                <span className="whitespace-nowrap">西尾久さんご</span>
              </p>
              <p className="mt-1 text-neutral-600">東京都荒川区西尾久</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
