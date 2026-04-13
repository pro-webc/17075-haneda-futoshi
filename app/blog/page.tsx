import SubHero from "@/components/SubHero";
import ScrollReveal from "@/components/ScrollReveal";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import ContactCtaSection from "@/components/ContactCtaSection";

const articles = [
  {
    title: "開業前に知っておきたい原価計算の基本",
    date: "2025.04.10",
    excerpt:
      "ラーメン1杯あたりの原価をどう考えるか。利益を出し続けるための計算方法を解説します。",
    imageAlt: "原価計算の基本",
  },
  {
    title: "素材選びで味の8割が決まる理由",
    date: "2025.04.03",
    excerpt:
      "良い素材を見極める目を養うことが、おいしいラーメンを作る第一歩です。",
    imageAlt: "素材選びの重要性",
  },
  {
    title: "融資を勝ち取る事業計画書の書き方",
    date: "2025.03.25",
    excerpt:
      "金融機関が見るポイントを押さえた、説得力のある事業計画書の作成方法。",
    imageAlt: "事業計画書の作成",
  },
  {
    title: "開業1年目に気をつけるべき3つのこと",
    date: "2025.03.18",
    excerpt:
      "開業直後のよくある失敗パターンと、それを避けるための具体的な対策を紹介します。",
    imageAlt: "開業1年目の注意点",
  },
  {
    title: "ラーメンの味を決める水の選び方",
    date: "2025.03.10",
    excerpt:
      "水はスープの基礎。地域の水質に合わせた調整方法と、理想的な水の条件について。",
    imageAlt: "水の選び方",
  },
  {
    title: "60歳からの開業、私が最初にしたこと",
    date: "2025.03.01",
    excerpt:
      "定年退職後にラーメン店を始めた代表が、最初の一歩をどう踏み出したかをお話しします。",
    imageAlt: "60歳からの開業",
  },
];

export default function BlogPage() {
  return (
    <>
      <SubHero
        title="代表のコラム"
        subtitle="開業を目指す方へ、経験から学んだことをお伝えします。"
        imageAlt="ブログ - 代表のコラム"
      />

      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-wide)] px-6">
          <div
            className="grid gap-[var(--space-gutter)]"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(20rem, 1fr))",
            }}
          >
            {articles.map((article, i) => (
              <ScrollReveal key={article.title} delay={i * 60}>
                <article
                  className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                  style={{ transitionDuration: "var(--duration-base)" }}
                >
                  <ImagePlaceholder
                    alt={article.imageAlt}
                    className="aspect-[16/10] w-full object-cover"
                    width={600}
                    height={375}
                  />
                  <div className="p-6">
                    <time className="text-xs text-neutral-500">
                      {article.date}
                    </time>
                    <h2 className="mt-2 text-lg font-semibold text-neutral-900 transition-colors group-hover:text-primary-600">
                      {article.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
                      {article.excerpt}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
