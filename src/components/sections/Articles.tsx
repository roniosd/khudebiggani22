"use client";
/* eslint-disable @next/next/no-img-element */

import { useMemo, useState } from "react";
import { articleFilters, articles, type Article } from "@/data/content";
import { Artboard } from "@/components/ui/Artboard";
import { Blob } from "@/components/ui/Blob";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Reveal } from "@/components/ui/Reveal";

/** Re-orders the same six questions per filter tab (no extra content in the design). */
function sortFor(filter: number): Article[] {
  if (filter === 1) return [...articles].reverse();
  if (filter === 2) {
    const len = (a: Article) => a.body.join("").length;
    return [...articles].sort((a, b) => len(a) - len(b));
  }
  return articles;
}

/**
 * Figma: "Group 16" heading, "Group 21" filters, the 2×3 article grid,
 * the white "Gradient" fade over the last row and the "আরো দেখো" button.
 * Section origin = page y 1600.
 */
export function Articles() {
  const [filter, setFilter] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const list = useMemo(() => sortFor(filter), [filter]);

  return (
    <section id="articles" className="relative overflow-x-clip pb-[99px]">
      <Artboard>
        <Blob src="/images/deco/blob-green.svg" width={48.8979} height={48.8972} x={1119.5} y={67.5} rotate={-165} />
        <Blob src="/images/deco/blob-yellow.svg" width={48.8972} height={48.8979} x={792.5} y={106.8} rotate={180} delay={1000} />
      </Artboard>

      <div className="relative mx-auto max-w-[1444px] px-4 pt-[75px] min-[1480px]:px-0">
        <Reveal>
          <h2 className="text-center text-[28px] leading-[1.35] font-bold text-ink sm:text-[35px] xl:-translate-x-px">
            কি? কেন? কিভাবে?
          </h2>
        </Reveal>

        <div role="group" aria-label="লেখা ফিল্টার" className="mt-[30px] flex flex-wrap justify-center gap-[22px] xl:translate-x-px">
          {articleFilters.map((label, i) => {
            const active = i === filter;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(i)}
                className={`flex h-10 items-center rounded-[30px] border px-5 text-[18px] leading-[1.35] transition-all duration-300 ease-out-soft ${
                  active
                    ? "border-brand-blue bg-brand-blue text-white shadow-[0_8px_20px_-10px_rgba(0,96,255,0.9)]"
                    : "border-[#dfe8f4] bg-[#f3f8ff] text-[#435b91] hover:-translate-y-0.5 hover:border-brand-blue/40"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="relative mt-[48px]">
          <ul
            key={filter}
            className={`grid grid-cols-1 gap-x-5 gap-y-9 lg:grid-cols-2 ${
              expanded ? "" : "max-h-[calc(401px*3+36px*2)] overflow-hidden lg:max-h-[calc(401px*3+36px*2)]"
            }`}
          >
            {list.map((article, i) => (
              <li key={article.title} className="animate-fade-in" style={{ animationDelay: `${i * 60}ms` }}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>

          {/* White fade over the last row, as in the design */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-x-[-8px] bottom-0 h-[401px] transition-opacity duration-700 ease-out-soft ${
              expanded ? "opacity-0" : "opacity-100"
            }`}
            style={{
              background:
                "linear-gradient(to bottom, rgba(253,255,253,0) 13.986%, #fdfffd 62.357%)",
            }}
          />

          <div
            className={`absolute bottom-[12px] left-1/2 -translate-x-1/2 transition-all duration-500 ${
              expanded ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
            }`}
          >
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-expanded={expanded}
              className="group inline-flex h-10 items-center gap-3 rounded-[24px] bg-brand-orange px-[30px] text-[16px] leading-6 font-medium whitespace-nowrap text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(247,110,72,0.7)]"
            >
              আরো দেখো
              <img
                src="/images/icons/arrow-small.svg"
                alt=""
                width={16}
                height={16}
                className="transition-transform duration-300 group-hover:translate-y-0.5 group-hover:rotate-90"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
