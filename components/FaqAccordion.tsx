"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
      {items.map((item, i) => (
        <div key={i}>
          <button
            className="flex w-full items-center justify-between px-6 py-5 text-left"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
          >
            <span className="pr-4 text-base font-medium text-neutral-900">
              {item.q}
            </span>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-neutral-400 transition-transform ${
                openIndex === i ? "rotate-180" : ""
              }`}
              style={{ transitionDuration: "var(--duration-fast)" }}
            />
          </button>
          {openIndex === i && (
            <div className="px-6 pb-5">
              <p className="text-sm leading-relaxed text-neutral-600">
                {item.a}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
