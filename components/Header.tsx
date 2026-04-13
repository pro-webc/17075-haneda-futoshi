"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import ImagePlaceholder from "./ImagePlaceholder";

const navItems = [
  { label: "新ラーメン学校", href: "/school" },
  { label: "代表紹介", href: "/about" },
  { label: "会社概要", href: "/company" },
  { label: "代表コラム", href: "/blog" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled
          ? "bg-white/80 shadow-sm backdrop-blur-lg"
          : "bg-transparent"
      }`}
      style={{ transitionDuration: "var(--duration-base)" }}
    >
      <nav className="relative z-10 mx-auto flex max-w-[var(--container-wide)] items-center justify-between px-6 py-4">
        <Link href="/" className="shrink-0">
          <ImagePlaceholder
            alt="西尾久さんご"
            className="h-9 w-auto rounded"
            width={120}
            height={36}
          />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-primary-500 ${
                  scrolled ? "text-neutral-900" : "text-white"
                }`}
                style={{ transitionDuration: "var(--duration-fast)" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="inline-flex h-9 items-center whitespace-nowrap rounded-xl bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            お問い合わせ
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`flex h-10 w-10 items-center justify-center rounded-lg md:hidden ${
            scrolled || isOpen ? "text-neutral-900" : "text-white"
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile menu panel */}
      {isOpen && (
        <div className="fixed inset-0 z-0 bg-white/95 pt-24 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-2 px-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-xl px-4 py-3 text-lg font-medium text-neutral-900 transition-colors hover:bg-neutral-100"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-4 flex h-12 items-center justify-center whitespace-nowrap rounded-xl bg-primary-600 text-base font-semibold text-white"
              onClick={() => setIsOpen(false)}
            >
              お問い合わせ
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
