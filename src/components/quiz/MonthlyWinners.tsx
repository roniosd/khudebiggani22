"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { monthlyWinners } from "@/data/quizZone";
import { Reveal } from "@/components/ui/Reveal";

/** Figma "Monthly winners" (160:5) — month picker + three winner cards. */
export function MonthlyWinners() {
  const [month, setMonth] = useState(monthlyWinners[0].month);
  const winners = monthlyWinners.find((m) => m.month === month)?.winners ?? [];

  return (
    <section className="bg-[#f7fbff] px-4 pt-14 pb-[68px] min-[1480px]:px-0">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <Reveal>
            <h2 className="text-[30px] leading-[1.4] font-semibold text-heading sm:text-[40px]">মাসের বিজয়ীরা</h2>
            <p className="mt-[7px] text-[19px] leading-[1.4] text-copy sm:text-[22px]">
              যাদের কৌতূহল আর নিয়মিত চর্চা নিয়ে গেছে সবার সামনে।
            </p>
          </Reveal>
          <label className="relative mt-[9px] block">
            <span className="sr-only">মাস বেছে নাও</span>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="h-[60px] w-[304px] cursor-pointer appearance-none rounded-full border border-[#d1dcfa] bg-white text-center text-[21px] font-medium text-brand-deep transition-colors duration-300 hover:border-brand-blue/60 sm:text-[23px]"
            >
              {monthlyWinners.map((m) => (
                <option key={m.month}>{m.month}</option>
              ))}
            </select>
            <span aria-hidden className="pointer-events-none absolute top-1/2 right-[52px] -translate-y-1/2 text-[23px] text-brand-deep">
              ↓
            </span>
          </label>
        </div>

        <ul key={month} className="mt-[46px] grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {winners.map((w, i) => (
            <Reveal as="li" key={w.name} delay={i * 120}>
              <div
                className="group relative flex h-full flex-col items-center rounded-[20px] px-6 pt-12 pb-9 text-center transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(16,24,65,0.35)]"
                style={{ backgroundColor: w.tint }}
              >
                <span
                  className="absolute top-[22px] left-6 w-[110px] rounded-full py-1 text-[18px] leading-[1.4] font-bold text-heading"
                  style={{ backgroundColor: w.pill }}
                >
                  {w.place}
                </span>
                <span className="relative block size-24 shrink-0 overflow-hidden rounded-full transition-transform duration-500 ease-out-soft group-hover:scale-110 group-hover:rotate-[-4deg]">
                  <img
                    src="/images/illustrations/sprite.png"
                    alt=""
                    className="absolute max-w-none object-cover"
                    style={{ width: w.art.w, height: w.art.h, left: w.art.x, top: w.art.y }}
                  />
                </span>
                <p className="mt-[25px] text-[26px] leading-[1.4] font-semibold text-heading sm:text-[30px]">{w.name}</p>
                <p className="mt-2 text-[18px] leading-[1.4] text-copy sm:text-[19px]">{w.school}</p>
                <p className="mt-6 w-[196px] rounded-full bg-white py-2 text-[24px] leading-[1.4] font-bold text-brand-blue sm:text-[26px]">
                  {w.xp}
                </p>
                <p className="mt-[25px] text-[20px] leading-[1.4] font-semibold text-[#7119e8] sm:text-[21px]">{w.badge}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
