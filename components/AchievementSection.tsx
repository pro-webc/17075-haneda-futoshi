import ScrollReveal from "./ScrollReveal";

export default function AchievementSection() {
  return (
    <section
      className="bg-primary-50"
      style={{ padding: "var(--space-section) 0" }}
    >
      <div className="mx-auto max-w-[var(--container-narrow)] px-6 text-center">
        <ScrollReveal>
          <p className="text-sm font-medium tracking-wider text-primary-600">
            開業から
            <span className="whitespace-nowrap">4年目</span>
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900">
            Web評価{" "}
            <span className="whitespace-nowrap">地域1番店</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-neutral-600">
            飲食未経験・
            <span className="whitespace-nowrap">60歳</span>
            で開業した代表自身が、
            このカリキュラムの有効性を証明しています。
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
