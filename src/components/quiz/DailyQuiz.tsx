"use client";

import { useEffect, useState } from "react";
import { quiz } from "@/data/content";
import { today } from "@/data/quizZone";

const KEY = `kb:daily-quiz:${today.date}`;

/**
 * Figma "Today’s quiz" (160:58). One attempt per day: the chosen answer is locked after
 * submitting and remembered in localStorage (keyed by the challenge date) until a real
 * account system exists.
 */
export function DailyQuiz() {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  /** Set when "উত্তর দাও" is pressed before choosing an option. */
  const [nudge, setNudge] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved !== null) {
      // Restore today's answer after hydration (the server always renders the fresh state).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelected(Number(saved));
      setSubmitted(true);
    }
  }, []);

  const submit = () => {
    if (selected === null) {
      setNudge(true);
      return;
    }
    localStorage.setItem(KEY, String(selected));
    setSubmitted(true);
  };

  const correct = submitted && selected === quiz.answerIndex;

  const optionClass = (i: number) => {
    const isSelected = i === selected;
    const isAnswer = i === quiz.answerIndex;
    if (submitted) {
      if (isAnswer) return "border-brand-green bg-brand-green text-white";
      if (isSelected) return "border-brand-coral bg-brand-coral text-white animate-[shake_0.4s]";
      return "border-[#d1dcfa] bg-white text-heading opacity-60";
    }
    if (isSelected) return "border-brand-blue bg-tint-blue text-brand-navy shadow-[0_8px_20px_-12px_rgba(0,96,255,0.9)]";
    return "border-[#d1dcfa] bg-white text-heading hover:border-brand-blue/50 hover:bg-tint-sky";
  };

  return (
    <div className="flex flex-col rounded-[24px] bg-white px-6 pt-7 pb-8 sm:px-8">
      <h2 className="text-[30px] leading-[1.4] font-bold text-heading sm:text-[36px]">আজকের কুইজ</h2>
      <div className="mt-2 flex flex-wrap items-center gap-x-[22px] gap-y-2">
        <span className="min-w-[154px] rounded-full bg-brand-yellow px-3 py-1 text-center text-[18px] leading-[1.4] font-medium text-heading">
          {today.topic}
        </span>
        <span className="text-[17px] leading-[1.4] whitespace-pre-wrap text-subtle sm:text-[19px]">{today.meta}</span>
      </div>

      <p id="quiz-question" className="mt-[30px] text-[24px] leading-[1.4] font-semibold text-heading sm:text-[32px]">
        {quiz.question}
      </p>

      <div
        role="radiogroup"
        aria-labelledby="quiz-question"
        className="mt-6 grid gap-x-5 gap-y-[18px] sm:mt-[54px] sm:grid-cols-2"
      >
        {quiz.options.map((option, i) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={i === selected}
            disabled={submitted}
            onClick={() => {
              setSelected(i);
              setNudge(false);
            }}
            className={`flex h-[62px] items-center rounded-full border-[1.5px] px-[18.5px] text-left text-[20px] leading-[1.4] font-medium transition-all duration-300 ease-out-soft enabled:active:scale-[0.98] sm:text-[22px] ${optionClass(i)}`}
          >
            {option}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={submit}
        disabled={submitted}
        className={`group mt-10 flex h-[60px] w-[270px] items-center justify-center gap-2 rounded-full text-[22px] leading-[1.4] font-semibold text-white transition-all duration-300 ease-out-soft sm:text-[24px] ${
          submitted
            ? correct
              ? "bg-brand-green"
              : "bg-brand-coral"
            : "bg-brand-orange enabled:hover:-translate-y-0.5 enabled:hover:shadow-[0_10px_24px_-8px_rgba(247,110,72,0.8)]"
        }`}
      >
        <span key={String(submitted)} className="inline-flex animate-fade-in items-center gap-2">
          {submitted ? (
            correct ? (
              "সঠিক উত্তর! 🎉"
            ) : (
              "ঠিক হয়নি!"
            )
          ) : (
            <>
              উত্তর দাও
              <span className="transition-transform duration-300 group-enabled:group-hover:translate-x-1">→</span>
            </>
          )}
        </span>
      </button>

      <p
        aria-live="polite"
        className={`mt-[23px] text-[19px] leading-[1.4] sm:text-[21px] ${nudge ? "animate-[shake_0.4s] text-brand-coral" : "text-subtle"}`}
      >
        {!submitted
          ? nudge
            ? "আগে একটি উত্তর বেছে নাও!"
            : "তোমার উত্তর বেছে নিয়ে জমা দাও।"
          : correct
            ? `দারুণ! তুমি ${today.xp.toLocaleString("bn-BD")} XP অর্জন করেছ।`
            : `সঠিক উত্তর: ${quiz.options[quiz.answerIndex]}। কাল আবার চেষ্টা করো!`}
      </p>
      <p className="mt-[11px] text-[18px] leading-[1.4] font-medium text-brand-deep sm:text-[20px]">
        প্রতিদিন নতুন প্রশ্ন, প্রতিদিন নতুন কিছু শেখা!
      </p>
    </div>
  );
}
