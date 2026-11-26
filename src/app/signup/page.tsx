import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignupForm } from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "নতুন অ্যাকাউন্ট — ক্ষুদে বিজ্ঞানী",
  description: "ইমেইল বা মোবাইল নম্বর দিয়ে বিনামূল্যে ক্ষুদে বিজ্ঞানী অ্যাকাউন্ট খোলো।",
};

export default function SignupPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <AuthShell welcome={["বিজ্ঞানের দলে", "তোমাকে স্বাগতম!"]} title="নতুন অ্যাকাউন্ট খোলো" subtitle="মাত্র এক মিনিটে যুক্ত হও—কুইজ খেলো, পয়েন্ট জেতো, শেখার অগ্রগতি রাখো।">
          <SignupForm />
        </AuthShell>
      </main>
      <SiteFooter />
    </>
  );
}
