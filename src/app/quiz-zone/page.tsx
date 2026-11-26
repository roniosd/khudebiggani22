import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { DailyQuizSection, NextWeekStudy, QuizZoneIntro } from "@/components/quiz/QuizZoneSections";
import { MonthlyWinners } from "@/components/quiz/MonthlyWinners";

export const metadata: Metadata = {
  title: "কুইজ জোন — ক্ষুদে বিজ্ঞানী",
  description: "খেলতে খেলতে বিজ্ঞান শেখো। আজকের প্রশ্নের উত্তর দাও, পয়েন্ট জেতো, হয়ে ওঠো ক্ষুদে বিজ্ঞানী।",
};

/** Figma: "Quiz Zone" (160:2). */
export default function QuizZonePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <QuizZoneIntro />
        <DailyQuizSection />
        <MonthlyWinners />
        <NextWeekStudy />
      </main>
      <SiteFooter />
    </>
  );
}
