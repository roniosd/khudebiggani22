"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/**
 * Figma: "Table of contents" (71:2569). The first entry is active by default (as designed);
 * after that the entry follows the section being read.
 */
export function TableOfContents({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      // A band across the upper part of the screen counts as "being read".
      { rootMargin: "-120px 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-labelledby="toc-heading" className="flex flex-col gap-6 rounded-[16px] border border-line bg-tint-sky p-6 sm:p-7">
      <p id="toc-heading" className="flex items-center gap-3 text-[22px] font-semibold text-heading lg:text-[26px]">
        <img src="/images/article/list.svg" alt="" width={24} height={24} />
        এই লেখায় যা জানবে
      </p>
      <ul className="flex flex-col gap-6">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActive(item.id)}
                className={`group flex items-center gap-3.5 text-[19px] transition-colors duration-300 lg:text-[21px] ${
                  isActive ? "font-semibold text-brand-blue" : "text-copy hover:text-brand-blue"
                }`}
              >
                <span
                  className={`h-[30px] w-1 shrink-0 rounded-[2px] transition-colors duration-300 ${
                    isActive ? "bg-brand-blue" : "bg-line group-hover:bg-brand-blue/40"
                  }`}
                />
                <span className="transition-transform duration-300 ease-out-soft group-hover:translate-x-1">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
