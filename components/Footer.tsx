import Link from "next/link";
import { MapPin, Phone, Instagram } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

const footerNav = [
  { label: "新ラーメン学校", href: "/school" },
  { label: "代表紹介", href: "/about" },
  { label: "会社概要", href: "/company" },
  { label: "ブログ", href: "/blog" },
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
            <p className="text-sm text-neutral-400">
              魚貝系ラーメン 西尾久さんご
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <span>東京都荒川区西尾久</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary-400" />
                <span className="whitespace-nowrap">5月より受付開始</span>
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

          {/* SNS */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">SNS</h3>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-400 transition-colors hover:bg-primary-600 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-800 pt-8 text-center text-xs text-neutral-500">
          <p>&copy; 2025 西尾久さんご. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
