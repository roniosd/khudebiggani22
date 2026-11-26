"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { lessonHref, studyCourse } from "@/data/quizZone";

const KEY = "kb:study-progress";
const EVENT = "kb:study-progress";
const EMPTY: string[] = [];

const bn = (n: number) => n.toLocaleString("bn-BD");
const bn2 = (n: number) => bn(n).padStart(2, "০");

/* Completed lesson slugs, kept in localStorage and shared by every component on the page. */
let cache: { raw: string | null; value: string[] } = { raw: null, value: EMPTY };
function read(): string[] {
  const raw = localStorage.getItem(KEY);
  if (raw !== cache.raw) {
    try {
      cache = { raw, value: raw ? JSON.parse(raw) : EMPTY };
    } catch {
      cache = { raw, value: EMPTY };
    }
  }
  return cache.value;
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
function useCompleted() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
function toggle(slug: string) {
  const done = read();
  const next = done.includes(slug) ? done.filter((s) => s !== slug) : [...done, slug];
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

/** Figma "Study topic sidebar" (160:380) — lesson list + reading progress. */
export function LessonSidebar({ current }: { current: string }) {
  const done = useCompleted();
  const total = studyCourse.lessons.length;
  const count = studyCourse.lessons.filter((l) => done.includes(l.slug)).length;

  return (
    <nav aria-labelledby="lessons-heading" className="rounded-[16px] bg-[#f7fbff] px-3 pt-6 pb-8">
      <div className="px-3">
        <p id="lessons-heading" className="text-[24px] leading-[1.5] font-semibold text-heading sm:text-[27px]">
          এই সপ্তাহের পাঠ
        </p>
        <p className="text-[18px] leading-[1.5] text-subtle sm:text-[19px]">{studyCourse.title}</p>
        <hr className="mt-[18px] border-line" />
      </div>

      <ol className="mt-[22px] flex flex-col gap-3">
        {studyCourse.lessons.map((lesson, i) => {
          const active = lesson.slug === current;
          const isDone = done.includes(lesson.slug);
          return (
            <li key={lesson.slug}>
              <Link
                href={lessonHref(lesson.slug)}
                aria-current={active ? "page" : undefined}
                className={`group relative flex min-h-[100px] gap-3 rounded-[10px] py-3 pr-4 pl-4 transition-colors duration-300 ${
                  active ? "bg-tint-blue" : "hover:bg-white"
                }`}
              >
                {active && <span className="absolute top-[14px] bottom-[14px] left-0 w-1 rounded-[2px] bg-brand-blue" />}
                <span
                  className={`w-9 shrink-0 pt-1 text-[21px] leading-[1.5] font-semibold ${
                    isDone ? "text-brand-green" : active ? "text-brand-blue" : "text-subtle"
                  }`}
                >
                  {isDone ? "✓" : bn2(i + 1)}
                </span>
                <span className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                  <span
                    className={`text-[20px] leading-[1.35] transition-colors duration-300 sm:text-[22px] ${
                      active ? "font-semibold text-brand-deep" : "text-copy group-hover:text-brand-navy"
                    }`}
                  >
                    {lesson.title}
                  </span>
                  <span className={`text-[16px] leading-[1.35] whitespace-pre-wrap ${active ? "text-brand-blue" : "text-subtle"}`}>
                    {active ? `এখন পড়ছ  •  ${bn(lesson.minutes)} মিনিট` : isDone ? "পড়া শেষ" : `${bn(lesson.minutes)} মিনিটের পাঠ`}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      <div className="mt-9 px-3">
        <hr className="border-line" />
        <div className="mt-6 flex items-center justify-between text-[20px] leading-[1.5]">
          <span className="font-medium text-heading">তোমার অগ্রগতি</span>
          <span className="text-subtle">
            {bn(count)}/{bn(total)}
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={count}
          aria-label="পাঠের অগ্রগতি"
          className="mt-4 h-1.5 overflow-hidden rounded-full bg-line"
        >
          <div className="h-full rounded-full bg-brand-green transition-[width] duration-700 ease-out-soft" style={{ width: `${(count / total) * 100}%` }} />
        </div>
        <p className="mt-[22px] text-[16px] leading-[1.5] text-subtle sm:text-[17px]">
          {count === total ? "দারুণ! এই সপ্তাহের সব পাঠ শেষ 🎉" : "পাঠ শেষে “পড়া শেষ” বেছে নাও।"}
        </p>
      </div>
    </nav>
  );
}

/** "পড়া শেষ ✓" — toggles this lesson's completion. */
export function MarkComplete({ slug }: { slug: string }) {
  const done = useCompleted().includes(slug);
  return (
    <div className="flex flex-wrap items-center gap-x-[30px] gap-y-3">
      <button
        type="button"
        onClick={() => toggle(slug)}
        aria-pressed={done}
        className={`flex h-[58px] min-w-[264px] items-center justify-center gap-2 rounded-full px-8 text-[21px] leading-[1.5] font-semibold text-white transition-all duration-300 ease-out-soft hover:-translate-y-0.5 sm:text-[23px] ${
          done
            ? "bg-brand-green hover:shadow-[0_10px_24px_-8px_rgba(88,198,103,0.8)]"
            : "bg-brand-deep hover:shadow-[0_10px_24px_-8px_rgba(16,44,131,0.8)]"
        }`}
      >
        <span key={String(done)} className="animate-fade-in whitespace-pre">
          {done ? "পড়া শেষ হয়েছে  ✓" : "পড়া শেষ  ✓"}
        </span>
      </button>
      <p aria-live="polite" className="text-[18px] leading-[1.5] text-subtle sm:text-[20px]">
        {done ? "দারুণ! চাইলে আবার চাপ দিয়ে বাতিল করতে পারো।" : "শেষ হলে চিহ্নিত করে পরের পাঠে যাও।"}
      </p>
    </div>
  );
}
