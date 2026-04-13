import Link from "next/link";
import {
  Phone,
  Mail,
  Calendar,
  CheckCircle,
  Utensils,
  Lock,
  ArrowRight,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import ContactForm from "@/components/ContactForm";

/* ---------- data ---------- */

const steps = [
  {
    num: 1,
    title: "お問い合わせ",
    icon: Phone,
    text: "お電話またはお問い合わせフォームからご連絡ください。お電話の場合は代表が直接応対します。フォームの場合は2日以内に代表から折り返しのご連絡を差し上げます。カリキュラムの内容、受講料、スケジュール、ご自身の状況に合った受講の進め方など、何でもお尋ねください。",
  },
  {
    num: 2,
    title: "ご相談・日程調整",
    icon: Calendar,
    text: "受講の意思が固まったら、具体的な受講日程を調整します。月1回の開催で、1回あたり最大4組の少人数制です。ご希望の時期や都合を伺いながら、最適な回をご提案します。遠方からお越しの方には、周辺の宿泊施設に関する情報もお伝えできます。",
  },
  {
    num: 3,
    title: "お申し込み・お支払い",
    icon: CheckCircle,
    text: "受講日程が確定したら、正式にお申し込みとなります。お支払いは銀行振込で、受講開始日の14日前までにお振り込みいただきます。振込先は申込後に個別にご案内します。",
  },
  {
    num: 4,
    title: "受講開始",
    icon: Utensils,
    text: "受講当日、ラーメン店「西尾久さんご」の店舗にお越しください。5日間の集中カリキュラムが始まります。持ち物や服装、当日の集合時間など、受講前に必要な情報は申込後にお伝えします。",
  },
];

const responseRows = [
  {
    label: "電話受付",
    value:
      "受付開始: 2026年5月予定（受付曜日・時間帯は開始時に掲載）",
  },
  {
    label: "電話折り返し",
    value: "営業時間外に代表から折り返し連絡",
  },
  { label: "フォーム返信", value: "2日以内にメールにて返信" },
  {
    label: "定休日",
    value: "火曜日（電話がつながりやすい曜日）",
  },
];

/* ---------- page ---------- */

export default function ContactPage() {
  return (
    <>
      {/* ─── 1. Hero ─── */}
      <PageHero
        title="お問い合わせ・受講申込"
        subtitle="新ラーメン学校への受講申込・ご質問は、お電話またはお問い合わせフォームにて承ります"
        location="東京都荒川区西尾久"
        breadcrumbs={[
          { label: "TOP", href: "/" },
          { label: "お問い合わせ・受講申込" },
        ]}
        imageAlt="お問い合わせ - 西尾久さんご店内カウンター風景"
      />

      {/* ─── 2. 電話での受講申込 ─── */}
      <section
        id="phone-section"
        className="bg-primary-50"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <div className="grid items-start gap-12 lg:grid-cols-[0.55fr_0.45fr]">
            <ScrollReveal>
              <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                電話での受講申込
              </h2>
              <p className="mt-4 text-lg font-semibold leading-relaxed text-primary-700">
                新ラーメン学校への受講申込は、お電話にて承っております。代表・
                <span className="whitespace-nowrap">羽田太志</span>
                が直接お話を伺います。
              </p>
              <div className="mt-6 space-y-5 text-base leading-[1.85] text-neutral-700">
                <p>
                  受講をご検討中の方は、まずお電話でご連絡ください。新ラーメン学校では、申込窓口を代表・
                  <span className="whitespace-nowrap">羽田太志</span>
                  本人が担当しています。カリキュラムの詳しい内容、受講の条件、次回開催のスケジュール、受講料のお支払い方法など、気になることは何でもお尋ねいただけます。「まだ開業するか決めていないが、話を聞いてみたい」「自分の状況で受講する意味があるか相談したい」といった段階のご連絡も歓迎します。電話だからこそ伝わるニュアンスや、その場で解消できる疑問があります。羽田は自身が開業前に「誰に相談すればいいかわからない」という経験をしているため、どのような質問にも率直にお答えします。
                </p>
              </div>

              {/* Phone number */}
              <div className="mt-8">
                <div className="flex items-center gap-3">
                  <Phone className="h-8 w-8 text-primary-600" />
                  <a
                    href="tel:09088091147"
                    className="text-3xl font-bold tracking-wider text-primary-700 transition-colors hover:text-primary-800"
                    style={{ transitionDuration: "var(--duration-fast)" }}
                  >
                    <span className="whitespace-nowrap">090-8809-1147</span>
                  </a>
                </div>
              </div>

              {/* Notes */}
              <div className="mt-4 space-y-1 text-sm leading-relaxed text-neutral-500">
                <p>
                  ※受付開始:{" "}
                  <span className="whitespace-nowrap">2026年5月</span>
                  予定。受付曜日・時間帯は受付開始時にこのページおよびTOPページで掲載いたします。
                </p>
                <p>
                  ※通話中や営業時間中で出られない場合は、折り返しご連絡いたします。着信履歴からの折り返しにも対応しておりますので、お気軽にお電話ください。
                </p>
              </div>

              {/* Phone CTA button */}
              <a
                href="tel:09088091147"
                className="mt-8 inline-flex h-[60px] min-w-[320px] items-center justify-center gap-2 rounded-3xl bg-primary-600 px-8 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg active:scale-[0.98]"
                style={{ transitionDuration: "var(--duration-fast)" }}
              >
                <Phone className="h-5 w-5" />
                <span className="whitespace-nowrap">電話で申し込む</span>
              </a>
              <p className="mt-2 text-xs text-neutral-400">
                ※スマートフォンからはタップで直接発信できます
              </p>
            </ScrollReveal>

            {/* Representative photo */}
            <ScrollReveal delay={80}>
              <ImagePlaceholder
                alt="代表 羽田太志 - カウンター越しに笑顔で迎える姿"
                className="aspect-[3/4] w-full rounded-2xl object-cover shadow-lg"
                width={480}
                height={640}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 3. お問い合わせの流れ ─── */}
      <section
        className="bg-white"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              お問い合わせの流れ
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              新ラーメン学校へのお問い合わせから受講開始までの流れをご案内します。電話・フォームのどちらからでも、同じ流れで受講に進むことができます。
            </p>
            <p className="mt-4 text-base leading-[1.85] text-neutral-700">
              新ラーメン学校への受講申込は、大手スクールのような複雑な手続きは一切ありません。代表の
              <span className="whitespace-nowrap">羽田太志</span>
              と直接やりとりをしながら、シンプルなステップで受講に進んでいただけます。お問い合わせの段階で受講を確定する必要はありません。まずは気軽にご連絡いただき、疑問点を解消したうえで参加をご判断ください。
            </p>
          </ScrollReveal>

          {/* Steps */}
          <ScrollReveal className="mt-12">
            <div className="rounded-2xl bg-neutral-50 p-6 shadow-sm sm:p-10">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.num} className="relative">
                      {/* Connector (hidden on first, visible on sm+) */}
                      {i > 0 && (
                        <div className="absolute -left-4 top-5 hidden h-0.5 w-8 border-t-2 border-dashed border-primary-300 sm:block lg:-left-4" />
                      )}
                      <div className="flex flex-col items-center text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white">
                          <span className="text-sm font-bold">{step.num}</span>
                        </div>
                        <Icon className="mt-3 h-6 w-6 text-primary-500" />
                        <h3 className="mt-2 text-base font-semibold text-neutral-900">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── 4. お問い合わせフォーム ─── */}
      <section
        id="contact-form"
        className="bg-neutral-100"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <h2 className="text-center text-2xl font-bold tracking-tight text-neutral-900">
              お問い合わせフォーム
            </h2>
            <p className="mx-auto mt-3 max-w-[40rem] text-center text-base leading-relaxed text-neutral-600">
              お電話が難しい場合や、まずは文面で質問を整理してから連絡したい場合は、以下のフォームからお問い合わせください。代表・
              <span className="whitespace-nowrap">羽田太志</span>
              が内容を確認し、折り返しご連絡いたします。
            </p>
          </ScrollReveal>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_240px]">
            <ScrollReveal>
              <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <ContactForm />
              </div>
            </ScrollReveal>

            {/* Side image (PC only) */}
            <ScrollReveal delay={80} className="hidden lg:block">
              <ImagePlaceholder
                alt="魚貝系ラーメン完成品"
                className="aspect-[1/2] w-full rounded-2xl object-cover opacity-90 shadow-sm"
                width={240}
                height={480}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 5. 対応時間・返信について ─── */}
      <section
        className="bg-white"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_180px]">
            <div>
              <ScrollReveal>
                <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                  対応時間・返信について
                </h2>
                <p className="mt-3 text-base leading-relaxed text-primary-700">
                  お問い合わせへの対応は、代表・
                  <span className="whitespace-nowrap">羽田太志</span>
                  本人が行っています。ラーメン店の営業と並行して対応しているため、以下の点をご了承ください。
                </p>
              </ScrollReveal>

              <ScrollReveal className="mt-6">
                <div className="space-y-5 text-base leading-[1.85] text-neutral-700">
                  <p>
                    新ラーメン学校へのお問い合わせは、大手スクールのコールセンターや受付スタッフではなく、代表の
                    <span className="whitespace-nowrap">羽田太志</span>
                    が直接対応しています。受講を検討されている方の状況や疑問に対して、最も正確で具体的な回答ができるのは現場の代表本人だという考えから、この体制を取っています。
                  </p>
                  <p>
                    お電話でのお問い合わせは、ラーメン店の営業時間中（
                    <span className="whitespace-nowrap">11:00〜15:00</span> /{" "}
                    <span className="whitespace-nowrap">17:00〜21:00</span>
                    ）は調理・接客のため出られない場合があります。営業時間外に折り返しのご連絡を差し上げますので、着信を残していただくか、お問い合わせフォームからご連絡ください。定休日（火曜日）は比較的お電話がつながりやすい時間帯です。
                  </p>
                  <p>
                    お問い合わせフォームからのご連絡に対しては、
                    <span className="whitespace-nowrap">2日以内</span>
                    にご登録のメールアドレス宛に返信いたします。仕込みや営業の状況によっては翌日の返信となる場合がありますが、すべてのお問い合わせに必ず目を通し、一件ずつ丁寧にお返事しています。
                    <span className="whitespace-nowrap">2日</span>
                    を過ぎても返信がない場合は、メールの受信設定やアドレスの入力誤りの可能性がありますので、お手数ですがお電話（
                    <a
                      href="tel:09088091147"
                      className="whitespace-nowrap text-primary-600 underline"
                    >
                      090-8809-1147
                    </a>
                    ）にて改めてご連絡ください。
                  </p>
                </div>
              </ScrollReveal>

              {/* Response time table */}
              <ScrollReveal className="mt-8">
                <div className="mx-auto max-w-[560px] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm">
                  <dl className="divide-y divide-neutral-200">
                    {responseRows.map((row) => (
                      <div
                        key={row.label}
                        className="grid gap-1 px-6 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
                      >
                        <dt className="text-sm font-semibold text-primary-700">
                          {row.label}
                        </dt>
                        <dd className="text-base text-neutral-900">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </ScrollReveal>
            </div>

            {/* Side thumbnail (PC only) */}
            <ScrollReveal delay={80} className="hidden lg:block">
              <ImagePlaceholder
                alt="代表 羽田太志 - カウンター前の自然な姿"
                className="aspect-[3/4] w-full rounded-xl object-cover shadow-sm"
                width={180}
                height={240}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 6. 個人情報の取り扱いについて ─── */}
      <section
        className="bg-neutral-100"
        style={{ padding: "var(--space-section-sm) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-content)] px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-[50rem] rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-6 w-6 shrink-0 text-primary-600" />
                <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                  個人情報の取り扱いについて
                </h2>
              </div>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-primary-700">
                お問い合わせフォームおよびお電話でご提供いただいた個人情報は、新ラーメン学校の運営に関する対応にのみ使用いたします。
              </p>
              <div className="mt-4 space-y-4 text-sm leading-[1.85] text-neutral-600">
                <p>
                  お問い合わせフォームに入力されたお名前、メールアドレス、電話番号、お問い合わせ内容は、受講申込の対応、ご質問への回答、受講に関するご連絡のみに使用します。第三者への提供・売却・共有は一切行いません。ご提供いただいた情報は代表・
                  <span className="whitespace-nowrap">羽田太志</span>
                  が責任をもって管理し、対応完了後も適切に保管します。
                </p>
                <p>
                  お預かりした個人情報の開示・訂正・削除をご希望の場合は、お電話（
                  <a
                    href="tel:09088091147"
                    className="whitespace-nowrap text-primary-600 underline"
                  >
                    090-8809-1147
                  </a>
                  ）またはメール（
                  <a
                    href="mailto:aqua.fresca007@gmail.com"
                    className="text-primary-600 underline"
                  >
                    aqua.fresca007@gmail.com
                  </a>
                  ）にてご連絡ください。ご本人確認のうえ、速やかに対応いたします。新ラーメン学校は個人事業（屋号:
                  西尾久さんご）として運営しており、個人情報保護法に基づく個人情報取扱事業者としての義務を遵守しています。
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── 7. 最終CTA ─── */}
      <section
        className="bg-primary-800"
        style={{ padding: "var(--space-section) 0" }}
      >
        <div className="mx-auto max-w-[var(--container-narrow)] px-6 text-center">
          <ScrollReveal>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              まずはお電話ください
            </h2>
            <p className="mx-auto mt-4 max-w-[32rem] text-base leading-relaxed text-white/80">
              受講を迷っている方も、まずは代表に相談するところから始められます。あなたの状況に合わせて、率直にお答えします。
            </p>
          </ScrollReveal>

          <ScrollReveal className="mt-10">
            <div className="flex items-center justify-center gap-3">
              <Phone className="h-6 w-6 text-primary-300" />
              <a
                href="tel:09088091147"
                className="text-3xl font-bold tracking-wider text-white transition-colors hover:text-primary-200"
              >
                <span className="whitespace-nowrap">090-8809-1147</span>
              </a>
            </div>
            <p className="mt-3 text-sm text-white/50">
              ※受付開始:{" "}
              <span className="whitespace-nowrap">2026年5月</span>予定
            </p>

            {/* Phone button */}
            <a
              href="tel:09088091147"
              className="mt-8 inline-flex h-[60px] min-w-[320px] items-center justify-center gap-2 rounded-3xl bg-white px-10 text-base font-semibold text-primary-800 transition-all hover:-translate-y-0.5 hover:bg-neutral-100 hover:shadow-lg active:scale-[0.98]"
              style={{ transitionDuration: "var(--duration-fast)" }}
            >
              <Phone className="h-5 w-5" />
              <span className="whitespace-nowrap">電話で申し込む</span>
            </a>

            {/* Form anchor */}
            <a
              href="#contact-form"
              className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-3xl border-2 border-white/30 px-8 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 active:scale-[0.98]"
              style={{ transitionDuration: "var(--duration-fast)" }}
            >
              <span className="whitespace-nowrap">
                フォームからお問い合わせ
              </span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
