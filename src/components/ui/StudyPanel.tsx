/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

type StudyPanelProps = {
  /** Small yellow uppercase line above the list. */
  subtitle: string;
  topics: readonly string[];
  /** Where the topics link to: one URL for all, or one per topic (same order as `topics`). */
  href: string | readonly string[];
};

/**
 * Navy topic list + kids photo in a scalloped frame on an orange pattern.
 * Same design on the landing page (71:2753) and in Quiz Zone "পরের সপ্তাহের কুইজের পড়াশোনা" (160:201).
 * The first row shows its arrow by default; the others reveal it on hover.
 */
export function StudyPanel({ subtitle, topics, href }: StudyPanelProps) {
  return (
    <div className="grid gap-2 lg:grid-cols-2">
      {/* Left: topic list */}
      <div className="relative min-h-[680px] overflow-hidden rounded-[24px] bg-brand-navy px-6 pt-[92px] pb-10 sm:px-[61px]">
        <p className="flex items-center gap-1 text-[16px] leading-[11px] text-brand-yellow uppercase">
          <img src="/images/icons/subtitle.svg" alt="" width={11.6116} height={11.4854} className="mr-1" />
          {subtitle}
        </p>
        <ul className="mt-[30px] border-t-[0.757px] border-dashed border-white/20">
          {topics.map((topic, i) => (
            <li key={topic} className="border-b-[0.757px] border-dashed border-white/20">
              <Link
                href={typeof href === "string" ? href : href[i]}
                className="group flex h-[89.36px] items-center justify-between gap-4"
              >
                <span className="text-[24px] leading-[51px] font-semibold tracking-[-2px] text-white transition-all duration-300 ease-out-soft group-hover:translate-x-2 group-hover:text-brand-yellow sm:text-[30px]">
                  {topic}
                </span>
                <img
                  src="/images/icons/environment.svg"
                  alt=""
                  width={21.1995}
                  height={16.13}
                  className={`shrink-0 transition-all duration-300 ease-out-soft group-hover:translate-x-0 group-hover:opacity-100 ${
                    i === 0 ? "opacity-100" : "-translate-x-3 opacity-0"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: kids photo in a scalloped frame on an orange pattern */}
      <div className="group relative min-h-[680px] overflow-hidden rounded-[24px]">
        <img
          src="/images/study/bg.png"
          alt=""
          className="absolute top-[-0.43%] left-0 h-[100.87%] w-full max-w-none"
        />
        <div className="absolute inset-y-[48px] left-1/2 aspect-[454.37/584.1] -translate-x-1/2 transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]">
          <img src="/images/study/kids.png" alt="" className="absolute inset-0 size-full rounded-[22.718px]" />
          <img src="/images/study/shape.png" alt="" className="absolute inset-0 size-full" />
        </div>
      </div>
    </div>
  );
}
