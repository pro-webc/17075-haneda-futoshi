import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

const footerNav = [
  { label: "新ラーメン学校", href: "/school" },
  { label: "代表紹介", href: "/about" },
  { label: "会社概要", href: "/company" },
  { label: "代表コラム", href: "/blog" },
  { label: "お問い合わせ", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="mx-auto max-w-[var(--container-wide)] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <ImagePlaceholder
              alt="西尾久さんご"
              className="h-10 w-auto rounded"
              width={140}
              height={40}
            />
            <p className="text-sm text-neutral-400">新ラーメン学校</p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <span className="text-neutral-300">
                  <span className="whitespace-nowrap">東京都荒川区</span>
                  <span className="whitespace-nowrap">西尾久7-1-10</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary-400" />
                <a
                  href="tel:09088091147"
                  className="whitespace-nowrap text-neutral-300 transition-colors hover:text-white"
                >
                  090-8809-1147
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary-400" />
                <a
                  href="mailto:aqua.fresca007@gmail.com"
                  className="text-neutral-300 transition-colors hover:text-white"
                >
                  aqua.fresca007@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">メニュー</h3>
            <ul className="space-y-2">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-primary-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">
              お問い合わせ
            </h3>
            <p className="text-sm leading-relaxed text-neutral-400">
              受講のお申し込みはお電話にて承っております。お気軽にお問い合わせください。
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1 text-sm text-primary-400 transition-colors hover:text-primary-300"
            >
              お問い合わせページへ
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-800 pt-8 text-center text-xs text-neutral-500">
          <p>&copy; 2026 西尾久さんご. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
