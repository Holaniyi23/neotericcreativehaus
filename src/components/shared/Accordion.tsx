"use client";
import { useState } from "react";

interface AccordionItem {
  question: string;
  answer: string;
}

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={i} className="border border-[var(--color-border)]">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-4 text-left"
            aria-expanded={openIndex === i}
          >
            <span className="font-semibold text-[var(--color-navy)]">{item.question}</span>
            <span className={"text-[var(--color-brand-blue)] transition-transform duration-300 " + (openIndex === i ? "rotate-180" : "")}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
          </button>
          {openIndex === i && (
            <div className="px-6 pb-4 text-[var(--color-text-secondary)] text-sm leading-relaxed">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
