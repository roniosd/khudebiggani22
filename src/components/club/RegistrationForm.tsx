"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  MOTIVATION_MAX,
  UPLOAD_MAX_BYTES,
  districts,
  institutionTypes,
  registrationRoles,
  type RoleId,
} from "@/data/scienceClub";

/**
 * Where applications are sent. Set NEXT_PUBLIC_CLUB_REGISTRATION_ENDPOINT to a URL that accepts a
 * multipart POST (Formspree, a Google Apps Script, your own API…). Without it the form validates and
 * shows the success screen, but the data goes nowhere.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_CLUB_REGISTRATION_ENDPOINT;

type Errors = Partial<Record<string, string>>;

const bn = (n: number) => n.toLocaleString("bn-BD");
/** Accept Bangla digits in the phone field. */
const toAsciiDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));

const inputBase =
  "h-[58px] w-full rounded-[9px] border bg-white px-[15px] text-[18px] text-heading outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-subtle focus:border-brand-blue focus:shadow-[0_0_0_4px_rgba(0,96,255,0.12)] sm:text-[20px]";
const border = (err?: string) => (err ? "border-brand-coral" : "border-[#d1ddea] hover:border-[#a4b1c2]");

/** Figma "Registration form card" (163:153). */
export function RegistrationForm() {
  const [role, setRole] = useState<RoleId>("ambassador");
  const [errors, setErrors] = useState<Errors>({});
  const [motivation, setMotivation] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  // The club page links here with ?role=volunteer / ?role=ambassador.
  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get("role");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (r === "volunteer" || r === "ambassador") setRole(r);
  }, []);

  const clearError = (name: string) => setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));

  const validate = (data: FormData): Errors => {
    const e: Errors = {};
    const text = (k: string) => String(data.get(k) ?? "").trim();
    const required = ["nameBn", "nameEn", "phone", "email", "district", "address", "institution", "institutionType", "classYear"];
    for (const k of required) if (!text(k)) e[k] = "এই ঘরটি পূরণ করা আবশ্যক";
    if (text("nameEn") && !/^[A-Za-z .'-]+$/.test(text("nameEn"))) e.nameEn = "শুধু ইংরেজি অক্ষরে নাম লিখো";
    if (text("phone") && !/^01[3-9]\d{8}$/.test(toAsciiDigits(text("phone")).replace(/[\s-]/g, "")))
      e.phone = "সঠিক ১১ সংখ্যার মোবাইল নম্বর দাও (01XXXXXXXXX)";
    if (text("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text("email"))) e.email = "সঠিক ইমেইল ঠিকানা দাও";
    for (const k of ["photo", "signature"]) {
      const f = data.get(k);
      if (!(f instanceof File) || f.size === 0) e[k] = k === "photo" ? "তোমার ছবি যুক্ত করো" : "তোমার স্বাক্ষর যুক্ত করো";
    }
    if (!data.get("consent")) e.consent = "আবেদন করতে এই ঘরে টিক দাও";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    data.set("role", role);
    const e = validate(data);
    setErrors(e);
    const first = Object.keys(e).find((k) => e[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setStatus("sending");
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        await new Promise((r) => setTimeout(r, 700));
      }
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("failed");
    }
  };

  if (status === "done") {
    const roleLabel = registrationRoles.find((r) => r.id === role)?.label;
    return (
      <div className="flex animate-fade-in flex-col items-center gap-5 rounded-[20px] border border-line bg-white px-6 py-16 text-center sm:px-10">
        <span className="flex size-20 items-center justify-center rounded-full bg-brand-green text-[40px] text-white">✓</span>
        <h2 className="text-[30px] leading-[1.4] font-semibold text-heading sm:text-[36px]">আবেদন জমা হয়েছে!</h2>
        <p className="max-w-[640px] text-[19px] leading-[1.6] text-copy sm:text-[22px]">
          {roleLabel} হিসেবে তোমার আবেদন আমরা পেয়েছি। নিশ্চিতকরণ ও পরবর্তী নির্দেশনা তোমার ইমেইল ও মোবাইলে পাঠানো হবে—যোগাযোগের তথ্য সচল রাখো।
        </p>
        <Link
          href="/science-club"
          className="mt-2 flex h-[58px] items-center rounded-full bg-brand-deep px-8 text-[20px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
        >
          বিজ্ঞান ক্লাবে ফিরে যাও
        </Link>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col gap-8 rounded-[20px] border border-line bg-white px-5 py-8 sm:p-10"
    >
      {/* Registration category */}
      <fieldset className="pb-6" data-field="role">
        <legend className="text-[21px] leading-[1.5] font-semibold text-heading sm:text-[23px]">আবেদনের ধরন *</legend>
        <div className="mt-[17px] grid gap-4 sm:grid-cols-2 sm:gap-6">
          {registrationRoles.map((r) => {
            const on = r.id === role;
            return (
              <label
                key={r.id}
                className={`flex h-16 cursor-pointer items-center gap-4 rounded-[10px] px-[18.5px] text-[20px] leading-[1.5] transition-all duration-300 ease-out-soft sm:text-[22px] ${
                  on
                    ? "border-[1.5px] border-brand-blue bg-tint-blue font-semibold text-brand-deep"
                    : "border border-[#d1ddea] bg-white text-copy hover:border-brand-blue/50 hover:bg-tint-sky"
                }`}
              >
                <input type="radio" name="roleChoice" value={r.id} checked={on} onChange={() => setRole(r.id)} className="peer sr-only" />
                <span className="relative size-[22px] shrink-0 rounded-full peer-focus-visible:shadow-[0_0_0_4px_rgba(0,96,255,0.25)]">
                  <img src={on ? "/images/club-register/radio-on-ring.svg" : "/images/club-register/radio-off.svg"} alt="" width={22} height={22} />
                  {on && (
                    <img
                      src="/images/club-register/radio-on-dot.svg"
                      alt=""
                      width={10}
                      height={10}
                      className="absolute top-1.5 left-1.5 animate-fade-in"
                    />
                  )}
                </span>
                {r.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Personal information */}
      <Group title="ব্যক্তিগত তথ্য">
        <Field name="nameBn" label="পুরো নাম (বাংলায়) *" error={errors.nameBn}>
          <input id="nameBn" name="nameBn" autoComplete="name" placeholder="তোমার পুরো নাম লিখো" onInput={() => clearError("nameBn")} className={`${inputBase} ${border(errors.nameBn)}`} />
        </Field>
        <Field name="nameEn" label="পুরো নাম (ইংরেজিতে) *" error={errors.nameEn}>
          <input id="nameEn" name="nameEn" lang="en" placeholder="তোমার নাম ইংরেজিতে লিখো" onInput={() => clearError("nameEn")} className={`${inputBase} ${border(errors.nameEn)}`} />
        </Field>
        <Field name="phone" label="মোবাইল নম্বর *" error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" onInput={() => clearError("phone")} className={`${inputBase} ${border(errors.phone)}`} />
        </Field>
        <Field name="email" label="ইমেইল ঠিকানা *" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="তোমার ইমেইল লিখো" onInput={() => clearError("email")} className={`${inputBase} ${border(errors.email)}`} />
        </Field>
        <Field name="birthDate" label="জন্মতারিখ (ঐচ্ছিক)">
          <DateInput />
        </Field>
        <Field name="district" label="জেলা *" error={errors.district}>
          <Select name="district" placeholder="জেলা বেছে নাও" options={districts} error={errors.district} onChange={() => clearError("district")} />
        </Field>
        <Field name="address" label="বর্তমান ঠিকানা *" error={errors.address} wide>
          <input id="address" name="address" autoComplete="street-address" placeholder="এলাকা, উপজেলা / থানা ও জেলার নাম লিখো" onInput={() => clearError("address")} className={`${inputBase} ${border(errors.address)}`} />
        </Field>
      </Group>

      {/* Education */}
      <Group title="শিক্ষাপ্রতিষ্ঠানের তথ্য">
        <Field name="institution" label="প্রতিষ্ঠানের নাম *" error={errors.institution} wide>
          <input id="institution" name="institution" placeholder="তোমার স্কুল, কলেজ বা বিশ্ববিদ্যালয়ের নাম" onInput={() => clearError("institution")} className={`${inputBase} ${border(errors.institution)}`} />
        </Field>
        <Field name="institutionType" label="প্রতিষ্ঠানের ধরন *" error={errors.institutionType}>
          <Select name="institutionType" placeholder="বেছে নাও" options={institutionTypes} error={errors.institutionType} onChange={() => clearError("institutionType")} />
        </Field>
        <Field name="classYear" label="শ্রেণি / বর্ষ *" error={errors.classYear}>
          <input id="classYear" name="classYear" placeholder="তোমার বর্তমান শ্রেণি বা বর্ষ লিখো" onInput={() => clearError("classYear")} className={`${inputBase} ${border(errors.classYear)}`} />
        </Field>
      </Group>

      {/* Motivation */}
      <div className="pb-6">
        <label htmlFor="motivation" className="text-[24px] leading-[1.5] font-semibold text-brand-navy sm:text-[27px]">
          কেন যুক্ত হতে চাও? (ঐচ্ছিক)
        </label>
        <textarea
          id="motivation"
          name="motivation"
          rows={4}
          maxLength={MOTIVATION_MAX}
          value={motivation}
          onChange={(e) => setMotivation(e.target.value)}
          placeholder="বিজ্ঞান ক্লাবে কীভাবে অবদান রাখতে চাও, সংক্ষেপে লিখো…"
          className="mt-[13px] h-[124px] w-full resize-y rounded-[10px] border border-[#d1ddea] bg-white px-[15px] py-[13px] text-[18px] leading-[1.5] text-heading outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-subtle hover:border-[#a4b1c2] focus:border-brand-blue focus:shadow-[0_0_0_4px_rgba(0,96,255,0.12)] sm:text-[20px]"
        />
        <div className="mt-3 flex justify-between gap-4 text-[16px] leading-[1.5] text-subtle sm:text-[17px]">
          <span>তোমার আগ্রহ বা অভিজ্ঞতার কথা জানাতে পারো।</span>
          <span aria-live="polite" className={motivation.length >= MOTIVATION_MAX ? "text-brand-coral" : ""}>
            {bn(motivation.length)} / {bn(MOTIVATION_MAX)}
          </span>
        </div>
      </div>

      {/* Photo & signature */}
      <div className="pb-6">
        <h2 className="text-[25px] leading-[1.5] font-semibold text-brand-navy sm:text-[29px]">ছবি ও স্বাক্ষর</h2>
        <p className="mt-0.5 text-[18px] leading-[1.5] text-subtle sm:text-[20px]">পরিষ্কার ছবি ব্যবহার করো, যেন লেখা ও মুখ স্পষ্ট বোঝা যায়।</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <Upload
            name="photo"
            label="সাম্প্রতিক ছবি *"
            cta="ছবি বেছে নাও"
            hint="সামনের দিক থেকে তোলা পরিষ্কার ছবি দাও।"
            error={errors.photo}
            onPick={() => clearError("photo")}
          />
          <Upload
            name="signature"
            label="স্বাক্ষর *"
            cta="স্বাক্ষর বেছে নাও"
            hint="সাদা কাগজে স্বাক্ষর করে ছবি তুলে আপলোড করো।"
            error={errors.signature}
            onPick={() => clearError("signature")}
          />
        </div>
      </div>

      {/* Declaration & submit */}
      <div className="border-t border-line pt-[29px]" data-field="consent">
        <label className="group flex cursor-pointer gap-[18px]">
          <input type="checkbox" name="consent" value="yes" onChange={() => clearError("consent")} className="peer sr-only" />
          <span
            aria-hidden
            className={`mt-[5px] flex size-6 shrink-0 items-center justify-center rounded-[5px] border-[1.5px] bg-white text-[15px] text-transparent transition-all duration-200 peer-checked:border-brand-blue peer-checked:bg-brand-blue peer-checked:text-white peer-focus-visible:shadow-[0_0_0_4px_rgba(0,96,255,0.25)] ${
              errors.consent ? "border-brand-coral" : "border-[#a4b1c2] group-hover:border-brand-blue"
            }`}
          >
            ✓
          </span>
          <span>
            <span className="block text-[18px] leading-[1.6] text-copy sm:text-[21px]">
              আমি নিশ্চিত করছি যে দেওয়া তথ্য সঠিক এবং ক্লাবের নিয়ম মেনে চলতে সম্মত।
            </span>
            <span className="mt-1 block text-[16px] leading-[1.5] text-subtle sm:text-[18px]">অপ্রাপ্তবয়স্ক হলে অভিভাবককে জানিয়ে আবেদন করো।</span>
          </span>
        </label>
        {errors.consent && <p className="mt-2 ml-[42px] text-[16px] text-brand-coral">{errors.consent}</p>}

        <div className="mt-[30px] flex flex-wrap items-center gap-x-9 gap-y-4">
          <button
            type="submit"
            disabled={status === "sending"}
            className="group flex h-[62px] w-full items-center justify-center gap-2 rounded-full bg-brand-deep text-[21px] leading-[1.5] font-semibold text-white transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(16,44,131,0.8)] disabled:translate-y-0 disabled:opacity-70 sm:w-[342px] sm:text-[23px]"
          >
            {status === "sending" ? (
              <>
                <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                জমা হচ্ছে…
              </>
            ) : (
              <>
                আবেদন জমা দাও
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </>
            )}
          </button>
          <Link href="/science-club" className="group flex items-center gap-2 text-[19px] leading-[1.5] font-medium text-brand-blue sm:text-[21px]">
            <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            বিজ্ঞান ক্লাবে ফিরে যাও
          </Link>
        </div>
        <p aria-live="polite" className={`mt-5 text-[16px] leading-[1.5] sm:text-[18px] ${status === "failed" ? "text-brand-coral" : "text-subtle"}`}>
          {status === "failed"
            ? "দুঃখিত, আবেদন পাঠানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করো।"
            : Object.values(errors).some(Boolean)
              ? "লাল চিহ্নিত ঘরগুলো ঠিক করে আবার জমা দাও।"
              : "জমা দেওয়ার আগে তথ্য, ছবি ও স্বাক্ষর মিলিয়ে নাও।"}
        </p>
      </div>
    </form>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="pb-6">
      <legend className="text-[25px] leading-[1.5] font-semibold text-brand-navy sm:text-[29px]">{title}</legend>
      <div className="mt-6 grid gap-x-6 gap-y-[14px] sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Field({
  name,
  label,
  error,
  wide = false,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div data-field={name} className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="block text-[18px] leading-[1.5] font-medium text-heading sm:text-[20px]">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1.5 animate-fade-in text-[16px] text-brand-coral">{error}</p>}
    </div>
  );
}

function Select({
  name,
  placeholder,
  options,
  error,
  onChange,
}: {
  name: string;
  placeholder: string;
  options: readonly string[];
  error?: string;
  onChange: () => void;
}) {
  const [value, setValue] = useState("");
  return (
    <div className="relative">
      <select
        id={name}
        name={name}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          onChange();
        }}
        className={`${inputBase} ${border(error)} cursor-pointer appearance-none pr-12 ${value ? "" : "text-subtle"}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-heading">
            {o}
          </option>
        ))}
      </select>
      <img src="/images/club-register/dropdown.svg" alt="" width={20} height={20} className="pointer-events-none absolute top-[19px] right-4" />
    </div>
  );
}

/** Native date picker with the design's "দিন / মাস / বছর" placeholder and calendar icon. */
function DateInput() {
  const ref = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  // No birth dates in the future (set after mount so prerendering stays deterministic).
  useEffect(() => {
    ref.current?.setAttribute("max", new Date().toISOString().slice(0, 10));
  }, []);
  return (
    <div className="relative">
      <input
        ref={ref}
        id="birthDate"
        name="birthDate"
        type="date"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`${inputBase} ${border()} pr-12 [&::-webkit-calendar-picker-indicator]:hidden ${!value && !focused ? "text-transparent" : ""}`}
      />
      {!value && !focused && (
        <span className="pointer-events-none absolute top-1/2 left-[15px] -translate-y-1/2 text-[18px] text-subtle sm:text-[20px]">দিন / মাস / বছর</span>
      )}
      <button
        type="button"
        aria-label="ক্যালেন্ডার খোলো"
        onClick={() => ref.current?.showPicker?.()}
        className="absolute top-1/2 right-3 flex size-9 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:bg-tint-blue"
      >
        <img src="/images/club-register/calendar.svg" alt="" width={22} height={22} />
      </button>
    </div>
  );
}

/** Dashed drop zone with preview — JPG/PNG up to 2 MB. */
function Upload({
  name,
  label,
  cta,
  hint,
  error,
  onPick,
}: {
  name: string;
  label: string;
  cta: string;
  hint: string;
  error?: string;
  onPick: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<{ url: string; name: string } | null>(null);
  const [localError, setLocalError] = useState("");
  const [dragging, setDragging] = useState(false);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview.url);
  }, [preview]);

  const accept = (file: File | undefined) => {
    const input = inputRef.current;
    if (!file || !input) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setLocalError("শুধু JPG বা PNG ছবি দাও");
      input.value = "";
      return;
    }
    if (file.size > UPLOAD_MAX_BYTES) {
      setLocalError("ছবির আকার সর্বোচ্চ ২ MB হতে পারবে");
      input.value = "";
      return;
    }
    // Keep the dropped file on the real input so it's submitted with the form.
    const dt = new DataTransfer();
    dt.items.add(file);
    input.files = dt.files;
    setLocalError("");
    setPreview({ url: URL.createObjectURL(file), name: file.name });
    onPick();
  };

  const remove = () => {
    if (inputRef.current) inputRef.current.value = "";
    setPreview(null);
  };

  const shownError = localError || error;

  return (
    <div data-field={name}>
      <label htmlFor={name} className="block text-[19px] leading-[1.5] font-medium text-heading sm:text-[21px]">
        {label}
      </label>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          accept(e.dataTransfer.files[0]);
        }}
        className={`relative mt-2 flex h-[176px] flex-col items-center justify-center overflow-hidden rounded-[12px] border border-dashed transition-colors duration-300 ${
          shownError ? "border-brand-coral bg-[#fff6f3]" : dragging ? "border-brand-blue bg-tint-blue" : "border-[#b9cce5] bg-[#f7fbff] hover:border-brand-blue hover:bg-tint-sky"
        }`}
      >
        <input
          ref={inputRef}
          id={name}
          name={name}
          type="file"
          accept="image/jpeg,image/png"
          onChange={(e) => accept(e.target.files?.[0])}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
        {preview ? (
          <div className="pointer-events-none flex items-center gap-5 px-6">
            <img src={preview.url} alt="" className="size-[120px] rounded-[10px] bg-white object-contain shadow-sm" />
            <div className="min-w-0">
              <p className="truncate text-[17px] text-heading">{preview.name}</p>
              <p className="mt-1 text-[16px] text-subtle">পরিবর্তন করতে আবার ক্লিক করো</p>
              <button type="button" onClick={remove} className="pointer-events-auto relative z-10 mt-2 text-[16px] font-medium text-brand-coral hover:underline">
                মুছে ফেলো
              </button>
            </div>
          </div>
        ) : (
          <div className="pointer-events-none flex flex-col items-center text-center">
            <img src="/images/club-register/upload.svg" alt="" width={30} height={30} />
            <p className="mt-4 text-[21px] leading-[1.5] font-semibold text-brand-blue sm:text-[23px]">{cta}</p>
            <p className="mt-2 text-[16px] leading-[1.5] whitespace-pre-wrap text-subtle sm:text-[18px]">{"JPG / PNG  •  সর্বোচ্চ ২ MB"}</p>
          </div>
        )}
      </div>
      <p className={`mt-4 text-[16px] leading-[1.5] sm:text-[17px] ${shownError ? "text-brand-coral" : "text-subtle"}`}>{shownError || hint}</p>
    </div>
  );
}
