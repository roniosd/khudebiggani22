"use client";

import { useState, type InputHTMLAttributes, type ReactNode } from "react";

/* Shared form controls for /login and /signup (same look as the club registration form). */

export const inputClass = (error?: string) =>
  `h-[58px] w-full rounded-[10px] border bg-white px-4 text-[18px] text-heading outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-subtle focus:border-brand-blue focus:shadow-[0_0_0_4px_rgba(0,96,255,0.12)] sm:text-[19px] ${
    error ? "border-brand-coral" : "border-[#d1ddea] hover:border-[#a4b1c2]"
  }`;

export function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[18px] leading-[1.5] font-medium text-heading sm:text-[19px]">
          {label}
        </label>
        {hint}
      </div>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 animate-fade-in text-[15px] text-brand-coral sm:text-[16px]">
          {error}
        </p>
      )}
    </div>
  );
}

/** Password input with a show/hide toggle. */
export function PasswordInput({ error, ...props }: InputHTMLAttributes<HTMLInputElement> & { error?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input
        {...props}
        type={visible ? "text" : "password"}
        aria-invalid={!!error}
        aria-describedby={error ? `${props.id}-error` : undefined}
        className={`${inputClass(error)} pr-[88px]`}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-pressed={visible}
        aria-label={visible ? "পাসওয়ার্ড লুকাও" : "পাসওয়ার্ড দেখাও"}
        className="absolute top-1/2 right-2 h-10 -translate-y-1/2 rounded-full px-3 text-[16px] font-medium text-brand-blue transition-colors hover:bg-tint-blue"
      >
        {visible ? "লুকাও" : "দেখাও"}
      </button>
    </div>
  );
}

export function Checkbox({ name, children, error, onChange }: { name: string; children: ReactNode; error?: string; onChange?: () => void }) {
  return (
    <label className="group flex cursor-pointer items-start gap-3">
      <input type="checkbox" name={name} value="yes" onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden
        className={`mt-[3px] flex size-[22px] shrink-0 items-center justify-center rounded-[5px] border-[1.5px] bg-white text-[14px] text-transparent transition-all duration-200 peer-checked:border-brand-blue peer-checked:bg-brand-blue peer-checked:text-white peer-focus-visible:shadow-[0_0_0_4px_rgba(0,96,255,0.25)] ${
          error ? "border-brand-coral" : "border-[#a4b1c2] group-hover:border-brand-blue"
        }`}
      >
        ✓
      </span>
      <span className="text-[17px] leading-[1.5] text-copy sm:text-[18px]">{children}</span>
    </label>
  );
}

export function SubmitButton({ busy, children, busyLabel }: { busy: boolean; children: ReactNode; busyLabel: string }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="group flex h-[60px] w-full items-center justify-center gap-2 rounded-full bg-brand-orange text-[21px] font-semibold text-white transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(247,110,72,0.8)] disabled:translate-y-0 disabled:opacity-70 sm:text-[22px]"
    >
      {busy ? (
        <>
          <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          {busyLabel}
        </>
      ) : (
        <>
          {children}
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </>
      )}
    </button>
  );
}

/* ---- validation helpers ---- */

const toAscii = (s: string) => s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));

/** Accepts an email address or a Bangladeshi mobile number (Bangla digits allowed). */
export function parseIdentifier(raw: string): { kind: "email" | "phone"; value: string } | null {
  const v = raw.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return { kind: "email", value: v.toLowerCase() };
  let digits = toAscii(v).replace(/[\s-]/g, "");
  if (digits.startsWith("+880")) digits = digits.slice(3);
  else if (digits.startsWith("880")) digits = digits.slice(2);
  if (/^01[3-9]\d{8}$/.test(digits)) return { kind: "phone", value: digits };
  return null;
}

/** 0–4 score for the signup strength meter. */
export function passwordScore(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p) || p.length >= 12) s++;
  return s;
}
