"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroCards } from "@/data/content";
import { TopicBadge } from "@/components/ui/TopicBadge";

const CARD_W = 344;
const GAP = 21; // 605.0078 - 240 - 344 in Figma
const STEP = CARD_W + GAP;
const N = heroCards.length;
const AUTOPLAY_MS = 5000;

/**
 * Infinite featured-article slider (Figma "Group 13" + prev/next buttons).
 * Renders three copies of the cards and silently re-centres after each
 * slide so it can loop forever in both directions. At rest it shows the
 * four cards exactly as laid out in the design.
 */
export function HeroCarousel() {
  const [index, setIndex] = useState(N);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);

  const go = useCallback((dir: 1 | -1) => {
    if (busy.current) return;
    busy.current = true;
    setAnimate(true);
    setIndex((i) => i + dir);
  }, []);

  const onTransitionEnd = (e: React.TransitionEvent<HTMLUListElement>) => {
    // Ignore transitions bubbling up from the cards' own hover effects.
    if (e.target !== e.currentTarget) return;
    busy.current = false;
    if (index >= 2 * N || index < N) {
      setAnimate(false);
      setIndex(N + (((index - N) % N) + N) % N);
    }
  };

  // Re-enable transitions on the frame after a silent jump.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, go]);

  const slides = [...heroCards, ...heroCards, ...heroCards];

  return (
    <div
      className="relative mx-auto max-w-[1440px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-[14px]" aria-roledescription="carousel" aria-label="বৈশিষ্ট্যপূর্ণ লেখা">
        <ul
          className="flex gap-[21px]"
          onTransitionEnd={onTransitionEnd}
          style={{
            transform: `translateX(${-index * STEP}px)`,
            transition: animate ? "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)" : "none",
          }}
        >
          {slides.map((card, i) => {
            const isClone = i < N || i >= 2 * N;
            return (
              <li key={i} aria-hidden={isClone} className="shrink-0">
                <Link
                  href={card.slug ? `/articles/${card.slug}` : "#articles"}
                  tabIndex={isClone ? -1 : undefined}
                  className="group relative block h-[454px] w-[344px] overflow-hidden rounded-[14px] bg-white"
                >
                  <img
                    src={card.image}
                    alt=""
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-110"
                  />
                  {card.shade > 0 && (
                    <span
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,${card.shade}))` }}
                    />
                  )}
                  <span className="absolute top-[271px] left-[20.94px] flex w-[290.195px] flex-col items-start gap-[8.256px] transition-transform duration-500 ease-out-soft group-hover:-translate-y-2">
                    <TopicBadge topic={card.topic} />
                    <span className="text-[26px] leading-[1.27] font-medium text-white">{card.title}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Buttons sit just outside the content column, at their Figma offsets */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="আগের স্লাইড"
        className="absolute top-[258px] left-1 z-10 flex size-8 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 hover:scale-115 active:scale-95 min-[1580px]:-left-[62px]"
      >
        <img src="/images/icons/slide-prev.svg" alt="" width={16} height={16} />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="পরের স্লাইড"
        className="absolute top-[211px] right-1 z-10 flex size-8 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 hover:scale-115 active:scale-95 min-[1580px]:-right-[63px]"
      >
        <img src="/images/icons/slide-next.svg" alt="" width={16} height={16} />
      </button>
    </div>
  );
}
