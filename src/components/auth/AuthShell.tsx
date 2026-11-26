/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";

const perks = [
  { icon: "🏆", text: "প্রতিদিনের কুইজে পয়েন্ট জমাও, সেরা ১০-এ ওঠো" },
  { icon: "📚", text: "পড়ার অগ্রগতি সংরক্ষণ করো যেকোনো ডিভাইসে" },
  { icon: "🔬", text: "বিজ্ঞান ক্লাবের আয়োজনের খবর সবার আগে পাও" },
];

/**
 * Shared layout for /login and /signup (no Figma frame — built from the site's design language:
 * deep-navy band, sky panel with the scalloped kids photo from the study panel, white form card).
 */
export function AuthShell({
  title,
  subtitle,
  welcome,
  children,
}: {
  title: string;
  subtitle: string;
  /** Two-line heading on the navy welcome panel. */
  welcome: [string, string];
  children: ReactNode;
}) {
  return (
    <section className="relative bg-[#f7fbff] px-4 pt-[124px] pb-16 sm:pt-[140px] sm:pb-20 min-[1240px]:px-0">
      {/* Navy band behind the fixed nav pill, like every other inner page */}
      <div className="absolute inset-x-0 top-0 h-[260px] bg-brand-deep" aria-hidden />

      <div className="relative mx-auto grid max-w-[1200px] overflow-hidden rounded-[24px] bg-white shadow-[0_30px_80px_-40px_rgba(16,44,131,0.45)] lg:grid-cols-[1fr_1.1fr]">
        {/* Left: welcome panel */}
        <div className="relative hidden flex-col overflow-hidden bg-brand-navy px-10 pt-12 pb-10 text-white lg:flex">
          <p className="text-[20px] leading-[1.5] font-medium text-brand-yellow">ক্ষুদে বিজ্ঞানী</p>
          <p className="mt-2 text-[38px] leading-[1.3] font-semibold">
            {welcome[0]}
            <br />
            {welcome[1]}
          </p>
          <ul className="mt-7 flex flex-col gap-4">
            {perks.map((p) => (
              <li key={p.text} className="flex items-start gap-3 text-[19px] leading-[1.5] text-[#d1dcfa]">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-[18px]">{p.icon}</span>
                {p.text}
              </li>
            ))}
          </ul>

          <div className="group relative mt-10 min-h-[300px] flex-1 overflow-hidden rounded-[20px]">
            <img src="/images/study/bg.png" alt="" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-y-6 left-1/2 aspect-[454.37/584.1] -translate-x-1/2 transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]">
              <img src="/images/study/kids.png" alt="" className="absolute inset-0 size-full rounded-[22.718px]" />
              <img src="/images/study/shape.png" alt="" className="absolute inset-0 size-full" />
            </div>
          </div>
        </div>

        {/* Right: form */}
        <div className="px-6 py-10 sm:px-12 sm:py-12">
          <h1 className="animate-fade-in text-[32px] leading-[1.35] font-semibold text-heading sm:text-[40px]">{title}</h1>
          <p className="mt-2 text-[18px] leading-[1.5] text-copy sm:text-[20px]">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </section>
  );
}
