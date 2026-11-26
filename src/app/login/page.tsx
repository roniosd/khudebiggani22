import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "লগইন — ক্ষুদে বিজ্ঞানী",
  description: "ইমেইল বা মোবাইল নম্বর আর পাসওয়ার্ড দিয়ে তোমার ক্ষুদে বিজ্ঞানী অ্যাকাউন্টে লগইন করো।",
};

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <AuthShell welcome={["কৌতূহলের পথে", "আবার স্বাগতম!"]} title="লগইন করো" subtitle="ইমেইল বা মোবাইল নম্বর আর পাসওয়ার্ড দিয়ে তোমার অ্যাকাউন্টে ঢোকো।">
          <LoginForm />
        </AuthShell>
      </main>
      <SiteFooter />
    </>
  );
}
