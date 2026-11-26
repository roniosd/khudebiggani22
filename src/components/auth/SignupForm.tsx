"use client";

import Link from "next/link";
import { useState } from "react";
import { signup } from "@/lib/auth";
import { Checkbox, Field, PasswordInput, SubmitButton, inputClass, parseIdentifier, passwordScore } from "./fields";

type Errors = Partial<Record<"name" | "identifier" | "password" | "confirm" | "terms" | "form", string>>;

const strength = [
  { label: "খুব দুর্বল", color: "bg-brand-coral" },
  { label: "দুর্বল", color: "bg-brand-coral" },
  { label: "মোটামুটি", color: "bg-brand-yellow" },
  { label: "ভালো", color: "bg-brand-green" },
  { label: "খুব শক্তিশালী", color: "bg-brand-green" },
];

export function SignupForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [doneName, setDoneName] = useState<string | null>(null);
  const score = passwordScore(password);

  const clear = (k: keyof Errors) => setErrors((e) => (e[k] || e.form ? { ...e, [k]: undefined, form: undefined } : e));

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const raw = String(data.get("identifier") ?? "");
    const confirm = String(data.get("confirm") ?? "");
    const id = parseIdentifier(raw);
    const e: Errors = {};
    if (!name) e.name = "তোমার নাম লিখো";
    if (!raw.trim()) e.identifier = "ইমেইল বা মোবাইল নম্বর লিখো";
    else if (!id) e.identifier = "সঠিক ইমেইল বা ১১ সংখ্যার মোবাইল নম্বর দাও";
    if (password.length < 8) e.password = "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে";
    if (!confirm) e.confirm = "পাসওয়ার্ডটি আবার লেখো";
    else if (confirm !== password) e.confirm = "দুটি পাসওয়ার্ড মেলেনি";
    if (!data.get("terms")) e.terms = "অ্যাকাউন্ট খুলতে এই ঘরে টিক দাও";
    setErrors(e);
    if (Object.keys(e).length || !id) return;

    setBusy(true);
    try {
      await signup({ name, identifier: id.value, kind: id.kind, password });
      setDoneName(name);
    } catch (err) {
      setErrors({ form: err instanceof Error && err.message.length > 3 ? err.message : "অ্যাকাউন্ট খোলা যায়নি। একটু পরে আবার চেষ্টা করো।" });
    } finally {
      setBusy(false);
    }
  };

  if (doneName) {
    return (
      <div className="flex animate-fade-in flex-col items-center gap-4 py-8 text-center">
        <span className="flex size-[76px] items-center justify-center rounded-full bg-brand-green text-[38px] text-white">✓</span>
        <p className="text-[28px] font-semibold text-heading">অভিনন্দন, {doneName}!</p>
        <p className="text-[19px] leading-[1.6] text-copy">তোমার অ্যাকাউন্ট তৈরি হয়েছে। এখন লগইন করে কুইজ খেলা আর পয়েন্ট জমানো শুরু করো।</p>
        <Link href="/login" className="mt-2 flex h-[54px] items-center rounded-full bg-brand-orange px-8 text-[19px] font-semibold text-white transition-transform hover:-translate-y-0.5">
          লগইন করো
        </Link>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
      <Field id="name" label="তোমার নাম" error={errors.name}>
        <input id="name" name="name" autoComplete="name" placeholder="পুরো নাম লিখো" aria-invalid={!!errors.name} onInput={() => clear("name")} className={inputClass(errors.name)} />
      </Field>

      <Field id="identifier" label="ইমেইল বা মোবাইল নম্বর" error={errors.identifier}>
        <input
          id="identifier"
          name="identifier"
          autoComplete="username"
          inputMode="email"
          placeholder="you@example.com বা 01XXXXXXXXX"
          aria-invalid={!!errors.identifier}
          onInput={() => clear("identifier")}
          className={inputClass(errors.identifier)}
        />
      </Field>

      <Field id="password" label="পাসওয়ার্ড" error={errors.password}>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          placeholder="কমপক্ষে ৮ অক্ষর"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            clear("password");
          }}
          error={errors.password}
        />
        {password && (
          <div className="mt-2.5 flex items-center gap-3" aria-live="polite">
            <div className="flex flex-1 gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < score ? strength[score].color : "bg-line"}`} />
              ))}
            </div>
            <span className="w-[110px] text-right text-[15px] text-subtle">{strength[score].label}</span>
          </div>
        )}
      </Field>

      <Field id="confirm" label="পাসওয়ার্ড আবার লেখো" error={errors.confirm}>
        <PasswordInput id="confirm" name="confirm" autoComplete="new-password" placeholder="একই পাসওয়ার্ড আবার লেখো" error={errors.confirm} onInput={() => clear("confirm")} />
      </Field>

      <div>
        <Checkbox name="terms" error={errors.terms} onChange={() => clear("terms")}>
          আমি ক্ষুদে বিজ্ঞানীর নিয়ম ও গোপনীয়তা নীতিতে সম্মত। অপ্রাপ্তবয়স্ক হলে অভিভাবককে জানিয়ে অ্যাকাউন্ট খুলছি।
        </Checkbox>
        {errors.terms && <p className="mt-1.5 ml-[34px] text-[15px] text-brand-coral sm:text-[16px]">{errors.terms}</p>}
      </div>

      {errors.form && (
        <p role="alert" className="animate-[shake_0.4s] rounded-[12px] bg-[#fff1ec] px-4 py-3 text-[16px] text-brand-coral sm:text-[17px]">
          {errors.form}
        </p>
      )}

      <div className="mt-2">
        <SubmitButton busy={busy} busyLabel="অ্যাকাউন্ট তৈরি হচ্ছে…">
          অ্যাকাউন্ট খোলো
        </SubmitButton>
      </div>

      <p className="mt-2 text-center text-[17px] text-copy sm:text-[18px]">
        আগে থেকেই অ্যাকাউন্ট আছে?{" "}
        <Link href="/login" className="font-semibold text-brand-blue hover:underline">
          লগইন করো
        </Link>
      </p>
    </form>
  );
}
