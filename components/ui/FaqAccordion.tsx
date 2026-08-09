"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/content/faq";

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openSet, setOpenSet] = useState<Set<number>>(new Set([0]));

  const toggle = (i: number) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <ul className="divide-y divide-line">
      {items.map((item, i) => {
        const open = openSet.has(i);
        return (
          <li key={item.question} className="ig-faq-item" data-open={open}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={open}
              aria-controls={`faq-panel-${i}`}
              className="flex w-full items-center gap-4 py-5 text-left md:gap-6"
            >
              <span className="ig-meta hidden w-9 shrink-0 sm:block">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-serif text-lg text-ink">{item.question}</span>
              <span
                className="ig-faq-toggle flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink"
                aria-hidden="true"
              >
                <i className="bi bi-plus" />
              </span>
            </button>
            {open ? (
              <p id={`faq-panel-${i}`} className="max-w-[64ch] pb-6 pl-0 pr-4 text-sm leading-relaxed text-ink-mute sm:pl-13">
                {item.answer}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
