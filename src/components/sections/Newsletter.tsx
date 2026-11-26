"use client";

import { useState, type FormEvent } from "react";

/**
 * Footer e-mail sign-up. There is no backend yet, so submitting only
 * validates the address and shows a confirmation state.
 * TODO: wire to the real newsletter endpoint.
 */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
  };

  return (
    <form onSubmit={onSubmit} className="w-full max-w-[520px]">
      <label htmlFor="newsletter-email" className="block text-[16px] leading-6 tracking-[-0.16px] text-white">
        আপনার ইমেইল দিয়ে খুদেবিজ্ঞানীর আপডেট পান।
      </label>
      <div className="relative mt-[15px] h-[58px] rounded-[100px] bg-[#2e5aed] transition-shadow duration-300 focus-within:shadow-[0_0_0_3px_rgba(249,211,12,0.6)]">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          disabled={done}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="আপনার ইমেইল লিখুন..."
          className="size-full rounded-[100px] bg-transparent pr-[130px] pl-5 text-[16px] text-white outline-none placeholder:text-white/60"
        />
        <button
          type="submit"
          disabled={done}
          className="absolute top-1 right-[5px] h-[50px] w-[113.8px] rounded-[100px] bg-white text-[16px] leading-4 font-medium tracking-[-0.48px] text-[#101841] transition-all duration-300 hover:bg-brand-yellow disabled:bg-brand-green disabled:text-white"
        >
          {done ? "ধন্যবাদ ✓" : "সাবস্ক্রাইব"}
        </button>
      </div>
    </form>
  );
}
