import Link from "next/link";
import { howToSteps, lessonHref, nextWeek, studyCourse, today } from "@/data/quizZone";
import { StudyPanel } from "@/components/ui/StudyPanel";
import { Reveal } from "@/components/ui/Reveal";
import { DailyQuiz } from "./DailyQuiz";
import { TopTenBoard } from "./TopTenBoard";

const bn = (n: number) => n.toLocaleString("bn-BD");

/**
 * Figma "Quiz Zone introduction" (160:3) — 380px deep-navy band.
 * Breadcrumb y140, title y185 (68px), tagline y282, intro y331; date card 340×108 at y220 on the right.
 */
export function QuizZoneIntro() {
  return (
    <section id="top" className="bg-brand-deep px-4 pt-[132px] pb-10 sm:pt-[140px] sm:pb-[18px] min-[1480px]:px-0">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <nav aria-label="ব্রেডক্রাম্ব" className="text-[16px] leading-[1.4] text-[#c8d9ff] sm:text-[18px]">
            <Link href="/" className="transition-colors duration-300 hover:text-white">
              হোম
            </Link>
            <span aria-hidden className="mx-2.5">
              ›
            </span>
            <span aria-current="page">কুইজ জোন</span>
          </nav>
          <h1 className="mt-3 animate-fade-in text-[44px] leading-[1.4] font-semibold text-white sm:mt-5 sm:text-[68px]">
            কুইজ জোন
          </h1>
          <p className="text-[22px] leading-[1.4] font-medium text-white sm:text-[30px]">খেলতে খেলতে বিজ্ঞান শেখো</p>
          <p className="mt-2 text-[18px] leading-[1.4] text-[#c8d9ff] sm:text-[22px]">
            আজকের প্রশ্নের উত্তর দাও, পয়েন্ট জেতো, হয়ে ওঠো ক্ষুদে বিজ্ঞানী।
          </p>
        </div>
        <a
          href="#daily-quiz"
          className="group flex h-[108px] w-full flex-col justify-center rounded-[18px] bg-brand-navy px-6 leading-[1.4] font-semibold transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)] sm:w-[340px] lg:mb-[34px]"
        >
          <span className="text-[19px] text-brand-yellow">{today.label}</span>
          <span className="text-[26px] text-white sm:text-[29px]">{today.date}</span>
        </a>
      </div>
    </section>
  );
}

function HowToParticipate() {
  return (
    <div className="rounded-[24px] bg-brand-navy px-6 pt-[26px] pb-[52px] sm:px-8">
      <h2 className="text-[26px] leading-[1.4] font-semibold text-white sm:text-[30px]">কীভাবে অংশ নেবে?</h2>
      <ol className="mt-[22px] flex flex-col gap-[18px]">
        {howToSteps.map((step, i) => (
          <li key={step.title} className="group flex gap-5">
            <span className="flex size-[42px] shrink-0 items-center justify-center rounded-full bg-brand-yellow text-[24px] leading-[1.4] font-bold text-heading transition-transform duration-300 ease-out-soft group-hover:scale-110">
              {bn(i + 1)}
            </span>
            <span className="-mt-[5px] flex flex-col gap-[3px]">
              {i === 0 ? (
                <Link
                  href="/login"
                  className="text-[21px] leading-[1.4] font-semibold text-white underline decoration-brand-yellow/60 decoration-2 underline-offset-[6px] transition-colors hover:text-brand-yellow sm:text-[23px]"
                >
                  {step.title}
                </Link>
              ) : (
                <span className="text-[21px] leading-[1.4] font-semibold text-white sm:text-[23px]">{step.title}</span>
              )}
              <span className="text-[17px] leading-[1.4] text-[#d1dcfa] sm:text-[19px]">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Figma "Daily quiz and top ten" (160:4) — 688px quiz column + 720px leaderboard on sky blue. */
export function DailyQuizSection() {
  return (
    <section id="daily-quiz" className="scroll-mt-[100px] bg-[#1f91fb] px-4 py-16 min-[1480px]:px-0">
      <div className="mx-auto grid max-w-[1440px] items-start gap-8 xl:grid-cols-[688fr_720fr]">
        <div className="flex flex-col gap-6">
          <DailyQuiz />
          <HowToParticipate />
        </div>
        <TopTenBoard />
      </div>
    </section>
  );
}

/** Figma "Next week study" (160:6) — reuses the landing page's study panel. */
export function NextWeekStudy() {
  return (
    <section id="next-week" className="scroll-mt-[100px] bg-[#1f91fb] px-4 pt-14 pb-[50px] min-[1480px]:px-0">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <Reveal>
            <h2 className="text-[30px] leading-[1.4] font-bold text-white sm:text-[40px]">{nextWeek.title}</h2>
            <p className="mt-[7px] text-[19px] leading-[1.4] text-white sm:text-[22px]">{nextWeek.subtitle}</p>
          </Reveal>
          <p className="mt-[11px] flex h-[54px] items-center rounded-full bg-brand-navy px-6 text-[20px] leading-[1.4] font-medium text-white sm:text-[22px]">
            {nextWeek.week}
          </p>
        </div>

        <div className="mt-[51px]">
          <StudyPanel
            subtitle={nextWeek.topicLine}
            topics={nextWeek.lessons}
            href={studyCourse.lessons.map((l) => lessonHref(l.slug))}
          />
        </div>

        <div className="mt-[31px] flex flex-wrap items-center justify-between gap-5">
          <p className="text-[19px] leading-[1.4] font-medium whitespace-pre-wrap text-white sm:text-[22px]">{nextWeek.meta}</p>
          <Link
            href={nextWeek.href}
            className="group flex h-[58px] w-[258px] items-center justify-center gap-2 rounded-full bg-brand-yellow text-[21px] leading-[1.4] font-semibold text-heading transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(249,211,12,0.9)] sm:text-[23px]"
          >
            {nextWeek.cta}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
