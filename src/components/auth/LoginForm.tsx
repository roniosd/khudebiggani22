"use client";

import Link from "next/link";
import { useState } from "react";
import { login } from "@/lib/auth";
import { Checkbox, Field, PasswordInput, SubmitButton, inputClass, parseIdentifier } from "./fields";

type Errors = { identifier?: string; password?: string; form?: string };

export function LoginForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [forgot, setForgot] = useState(false);

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const raw = String(data.get("identifier") ?? "");
    const password = String(data.get("password") ?? "");
    const id = parseIdentifier(raw);
    const e: Errors = {};
    if (!raw.trim()) e.identifier = "ইমেইল বা মোবাইল নম্বর লিখো";
    else if (!id) e.identifier = "সঠিক ইমেইল বা ১১ সংখ্যার মোবাইল নম্বর দাও";
    if (!password) e.password = "পাসওয়ার্ড লিখো";
    setErrors(e);
    if (Object.keys(e).length || !id) return;

    setBusy(true);
    try {
      await login({ identifier: id.value, kind: id.kind, password, remember: data.get("remember") === "yes" });
      setDone(true);
    } catch (err) {
      setErrors({ form: err instanceof Error && err.message.length > 3 ? err.message : "ইমেইল/মোবাইল বা পাসওয়ার্ড মেলেনি। আবার চেষ্টা করো।" });
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="flex animate-fade-in flex-col items-center gap-4 py-8 text-center">
        <span className="flex size-[76px] items-center justify-center rounded-full bg-brand-green text-[38px] text-white">✓</span>
        <p className="text-[28px] font-semibold text-heading">স্বাগতম!</p>
        <p className="text-[19px] leading-[1.6] text-copy">তুমি সফলভাবে লগইন করেছ। চলো, আজকের কুইজটা খেলে ফেলি!</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link href="/quiz-zone" className="flex h-[54px] items-center rounded-full bg-brand-orange px-7 text-[19px] font-semibold text-white transition-transform hover:-translate-y-0.5">
            কুইজ জোনে যাও
          </Link>
          <Link href="/" className="flex h-[54px] items-center rounded-full border border-line px-7 text-[19px] font-medium text-brand-deep transition-colors hover:bg-tint-sky">
            হোমপেজ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
      <Field id="identifier" label="ইমেইল বা মোবাইল নম্বর" error={errors.identifier}>
        <input
          id="identifier"
          name="identifier"
          autoComplete="username"
          inputMode="email"
          placeholder="you@example.com বা 01XXXXXXXXX"
          aria-invalid={!!errors.identifier}
          aria-describedby={errors.identifier ? "identifier-error" : undefined}
          onInput={() => setErrors((e) => ({ ...e, identifier: undefined, form: undefined }))}
          className={inputClass(errors.identifier)}
        />
      </Field>

      <Field
        id="password"
        label="পাসওয়ার্ড"
        error={errors.password}
        hint={
          <button type="button" onClick={() => setForgot((f) => !f)} className="text-[16px] font-medium text-brand-blue hover:underline">
            পাসওয়ার্ড ভুলে গেছ?
          </button>
        }
      >
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          placeholder="তোমার পাসওয়ার্ড"
          error={errors.password}
          onInput={() => setErrors((e) => ({ ...e, password: undefined, form: undefined }))}
        />
      </Field>

      {forgot && (
        <p className="animate-fade-in rounded-[12px] bg-tint-yellow px-4 py-3 text-[16px] leading-[1.6] text-copy sm:text-[17px]">
          পাসওয়ার্ড নতুন করে পেতে আমাদের ইমেইল করো{" "}
          <a href="mailto:hello@khudebiggani.org" className="font-medium text-brand-blue hover:underline">
            hello@khudebiggani.org
          </a>
          —তোমার নিবন্ধিত ইমেইল বা মোবাইল নম্বর জানিও।
        </p>
      )}

      <Checkbox name="remember">আমাকে মনে রাখো</Checkbox>

      {errors.form && (
        <p role="alert" className="animate-[shake_0.4s] rounded-[12px] bg-[#fff1ec] px-4 py-3 text-[16px] text-brand-coral sm:text-[17px]">
          {errors.form}
        </p>
      )}

      <div className="mt-2">
        <SubmitButton busy={busy} busyLabel="লগইন হচ্ছে…">
          লগইন করো
        </SubmitButton>
      </div>

      <div className="mt-3 flex items-center gap-4 text-[16px] text-subtle">
        <span className="h-px flex-1 bg-line" />
        নতুন এখানে?
        <span className="h-px flex-1 bg-line" />
      </div>
      <Link
        href="/signup"
        className="flex h-[58px] items-center justify-center rounded-full border-[1.5px] border-brand-deep text-[20px] font-semibold text-brand-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-deep hover:text-white"
      >
        নতুন অ্যাকাউন্ট খোলো
      </Link>
    </form>
  );
}
