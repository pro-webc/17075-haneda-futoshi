"use client";

import { useState, type FormEvent } from "react";
import { Clock } from "lucide-react";

const inquiryOptions = [
  "受講を申し込みたい",
  "受講を検討中・詳しく聞きたい",
  "カリキュラムについて質問がある",
  "受講料・お支払いについて質問がある",
  "その他のお問い合わせ",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-primary-50 p-8 text-center sm:p-10">
        <p className="text-lg font-semibold text-neutral-900">
          お問い合わせありがとうございます
        </p>
        <p className="mt-3 text-base leading-relaxed text-neutral-600">
          <span className="whitespace-nowrap">2日以内</span>
          にご登録のメールアドレス宛にご連絡いたします。万が一返信がない場合は、お手数ですがお電話（
          <a
            href="tel:09088091147"
            className="whitespace-nowrap text-primary-600 underline"
          >
            090-8809-1147
          </a>
          ）にてご連絡ください。
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center gap-3 rounded-lg bg-primary-50 px-4 py-3">
        <Clock className="h-5 w-5 shrink-0 text-primary-600" />
        <p className="text-sm font-semibold text-neutral-800">
          <span className="whitespace-nowrap">2日以内</span>
          に登録メールアドレス宛にご連絡させていただきます。
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="inquiry-type"
            className="mb-2 block text-sm font-semibold text-neutral-800"
          >
            お問い合わせ内容 <span className="text-danger">*</span>
          </label>
          <select
            id="inquiry-type"
            name="inquiry-type"
            required
            defaultValue=""
            className="h-12 w-full rounded-lg border border-neutral-300 bg-white px-4 text-base text-neutral-900 transition-colors focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            <option value="" disabled>
              選択してください
            </option>
            {inquiryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-semibold text-neutral-800"
          >
            お名前 <span className="text-danger">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="例: 山田太郎"
            className="h-12 w-full rounded-lg border border-neutral-300 bg-white px-4 text-base text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            style={{ transitionDuration: "var(--duration-fast)" }}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-neutral-800"
          >
            メールアドレス <span className="text-danger">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="例: taro.yamada@example.com"
            className="h-12 w-full rounded-lg border border-neutral-300 bg-white px-4 text-base text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            style={{ transitionDuration: "var(--duration-fast)" }}
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-semibold text-neutral-800"
          >
            電話番号
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="例: 090-1234-5678"
            className="h-12 w-full rounded-lg border border-neutral-300 bg-white px-4 text-base text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            style={{ transitionDuration: "var(--duration-fast)" }}
          />
        </div>

        <div>
          <label
            htmlFor="detail"
            className="mb-2 block text-sm font-semibold text-neutral-800"
          >
            お問い合わせ内容（詳細）
          </label>
          <textarea
            id="detail"
            name="detail"
            rows={5}
            placeholder="例: 飲食業の経験がないが受講できるか知りたい。次回の開催日程も教えてほしい"
            className="min-h-[10rem] w-full resize-y rounded-lg border border-neutral-300 bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            style={{ transitionDuration: "var(--duration-fast)" }}
          />
        </div>

        <button
          type="submit"
          className="flex h-14 w-full items-center justify-center rounded-xl bg-primary-600 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg active:scale-[0.98]"
          style={{ transitionDuration: "var(--duration-fast)" }}
        >
          送信する
        </button>
      </form>
    </div>
  );
}
