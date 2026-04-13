"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-primary-50 p-10 text-center">
        <p className="text-lg font-semibold text-neutral-900">
          お問い合わせを受け付けました
        </p>
        <p className="mt-2 text-base text-neutral-600">
          内容を確認の上、ご連絡いたします。しばらくお待ちください。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-neutral-900"
        >
          お名前 <span className="text-danger">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-4 text-base text-neutral-900 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          style={{ transitionDuration: "var(--duration-fast)" }}
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-neutral-900"
        >
          メールアドレス <span className="text-danger">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-4 text-base text-neutral-900 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          style={{ transitionDuration: "var(--duration-fast)" }}
        />
      </div>
      <div>
        <label
          htmlFor="phone"
          className="mb-2 block text-sm font-medium text-neutral-900"
        >
          電話番号
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-4 text-base text-neutral-900 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          style={{ transitionDuration: "var(--duration-fast)" }}
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-neutral-900"
        >
          お問い合わせ内容 <span className="text-danger">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="min-h-[8rem] w-full resize-y rounded-lg border border-neutral-200 bg-white px-4 py-3 text-base text-neutral-900 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          style={{ transitionDuration: "var(--duration-fast)" }}
        />
      </div>
      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center rounded-xl bg-primary-600 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg active:scale-[0.98]"
        style={{ transitionDuration: "var(--duration-fast)" }}
      >
        送信する
      </button>
    </form>
  );
}
