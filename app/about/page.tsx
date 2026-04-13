import SubHero from "@/components/SubHero";
import ScrollReveal from "@/components/ScrollReveal";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import ContactCtaSection from "@/components/ContactCtaSection";

export default function AboutPage() {
  return (
    <>
      <SubHero
        title="代表紹介"
        subtitle="60歳・未経験からの挑戦。その想いと軌跡。"
        imageAlt="代表紹介 - 西尾久さんご"
      />

      {/* Profile */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto grid max-w-[var(--container-content)] items-start gap-12 px-6 lg:grid-cols-[0.4fr_0.6fr]">
          <ScrollReveal>
            <ImagePlaceholder
              alt="代表 羽田太志"
              className="aspect-[3/4] w-full rounded-2xl object-cover"
              width={400}
              height={533}
            />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-sm font-semibold text-primary-600">代表</p>
            <h2 className="mt-2 text-2xl font-bold text-neutral-900">
              <span className="whitespace-nowrap">羽田太志</span>
            </h2>
            <p className="mt-1 text-base text-neutral-500">
              <span className="whitespace-nowrap">西尾久さんご</span> 店主 /{" "}
              <span className="whitespace-nowrap">新ラーメン学校</span> 主宰
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-700">
              <p>
                <span className="whitespace-nowrap">60歳</span>
                で定年退職後、飲食業の経験ゼロからラーメン店「
                <span className="whitespace-nowrap">西尾久さんご</span>
                」を開業。魚貝系ラーメンを看板メニューとし、
                <span className="whitespace-nowrap">4年目</span>
                にはWeb評価で
                <span className="whitespace-nowrap">地域1番店</span>
                を達成。
              </p>
              <p>
                開業前の徹底した準備と、日々の研究・改善の積み重ねにより、
                未経験からでも地域に愛される店を作れることを自ら証明しました。
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-narrow)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              開業までの道のり
            </h2>
          </ScrollReveal>
          <ScrollReveal className="mt-8 space-y-6 text-base leading-[1.85] text-neutral-700">
            <p>
              サラリーマン生活を終え、
              <span className="whitespace-nowrap">60歳</span>
              で第二の人生を始めようと決意しました。
              もともとラーメンが好きで、食べ歩きを趣味にしていたこともあり、
              「自分でも作れるのではないか」という想いが募っていきました。
            </p>
            <p>
              しかし、飲食業の経験はゼロ。料理の基礎すらおぼつかない状態からのスタートでした。
              インターネットで情報を集め、スクールにも通い、試行錯誤の日々。
              失敗を重ねながら、少しずつ「自分の味」を作り上げていきました。
            </p>
            <p>
              特にこだわったのは素材選び。魚貝系ラーメンの命とも言えるダシの素材は、
              実際に産地を訪ね、自分の舌で確かめました。
              ひしこイワシの煮干し、海老の頭、貝類。
              一つひとつの素材が持つ旨味を最大限に引き出す方法を研究し続けました。
            </p>
            <p>
              開業してからも試行錯誤は続きましたが、準備段階で培った知識と経験が大きな支えになりました。
              そして
              <span className="whitespace-nowrap">4年目</span>、
              Web評価で
              <span className="whitespace-nowrap">地域1番店</span>
              という評価をいただけるまでになりました。
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Achievement */}
      <section
        className="bg-neutral-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto grid max-w-[var(--container-content)] items-center gap-12 px-6 lg:grid-cols-2">
          <ScrollReveal>
            <ImagePlaceholder
              alt="西尾久さんご 店舗外観"
              className="aspect-[16/10] w-full rounded-2xl object-cover"
              width={700}
              height={437}
            />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-sm font-semibold text-primary-600">
              開業から
              <span className="whitespace-nowrap">4年目</span>
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900">
              Web評価{" "}
              <span className="whitespace-nowrap">地域1番店</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              未経験からの挑戦でも、正しい準備と日々の研鑽があれば、
              地域に愛される店を作ることができる。
              その事実が、新ラーメン学校のカリキュラムの有効性を証明しています。
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission */}
      <section
        className="bg-primary-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-narrow)] px-6 text-center">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              スクール開校への想い
            </h2>
            <blockquote className="mt-8 text-lg italic leading-relaxed text-neutral-700">
              <p>「失敗しない開業を、一人でも多くの方に。」</p>
            </blockquote>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-neutral-600">
              私自身が経験した試行錯誤のすべてを体系化し、
              次に挑戦する方が同じ失敗を繰り返さなくて済むように。
              退職金を賭けた挑戦が、報われる世界を作りたい。
              あなたが目的地に到達するまで、私は伴走者であり続けます。
            </p>
          </ScrollReveal>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
