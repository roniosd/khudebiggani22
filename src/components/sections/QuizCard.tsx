"use client";

import { useState } from "react";
import { quiz } from "@/data/content";

type Status = "idle" | "correct" | "wrong";

/**
 * "আজকের চ্যালেঞ্জ" card. Starts with option B selected (as in the design);
 * the user can pick an answer and check it with "উত্তর দেও".
 */
export function QuizCard() {
  const [selected, setSelected] = useState<number | null>(1);
  const [status, setStatus] = useState<Status>("idle");

  const pick = (i: number) => {
    setSelected(i);
    setStatus("idle");
  };

  const submit = () => {
    if (selected === null) return;
    setStatus(selected === quiz.answerIndex ? "correct" : "wrong");
  };

  const optionClass = (i: number) => {
    const isSelected = i === selected;
    const isAnswer = i === quiz.answerIndex;
    if (status === "wrong" && isSelected) return "border-brand-coral bg-brand-coral text-white animate-[shake_0.4s]";
    if (status === "wrong" && isAnswer) return "border-brand-green bg-white text-brand-green";
    if (isSelected) return "border-brand-green bg-brand-green text-white";
    return "border-[#dfe8f4] bg-white text-ink hover:border-brand-blue/50 hover:bg-[#f3f8ff]";
  };

  const buttonLabel =
    status === "correct" ? "সঠিক উত্তর! 🎉" : status === "wrong" ? "আবার চেষ্টা করো" : "উত্তর দেও";

  return (
    <div className="relative flex min-h-[400px] flex-col rounded-[24px] bg-white px-[30px] pt-[29px] pb-[23px] lg:min-w-0 lg:flex-[835_1_0%]">
      <span className="self-start rounded-[24px] bg-[#ffcd26] px-[14px] py-[5px] font-noto text-[17px] leading-[1.35] font-bold text-ink">
        {quiz.badge}
      </span>
      <p className="mt-[25px] ml-1 max-w-[470px] text-[22px] leading-[1.35] font-bold text-ink sm:text-[26px]">
        {quiz.question}
      </p>

      <div role="radiogroup" aria-label="উত্তর বাছাই করো" className="mt-[31px] grid max-w-[679px] gap-x-[10px] gap-y-[22px] sm:grid-cols-2">
        {quiz.options.map((option, i) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={i === selected}
            onClick={() => pick(i)}
            className={`flex h-12 items-center rounded-[26px] border-2 px-[14px] text-left text-[18px] leading-[1.35] font-medium transition-all duration-300 ease-out-soft active:scale-[0.98] ${optionClass(i)}`}
          >
            {option}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={status === "wrong" ? () => pick(selected ?? 0) : submit}
        className={`mt-[31px] h-10 min-w-[162px] self-start rounded-[24px] px-[30px] text-center text-[16px] leading-6 font-medium whitespace-nowrap text-white transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
          status === "correct"
            ? "bg-brand-green hover:shadow-[0_10px_24px_-8px_rgba(88,198,103,0.8)]"
            : "bg-brand-orange hover:shadow-[0_10px_24px_-8px_rgba(247,110,72,0.7)]"
        }`}
      >
        <span key={status} className="inline-block animate-fade-in">
          {buttonLabel}
        </span>
      </button>
    </div>
  );
}
