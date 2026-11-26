import type { Metadata } from "next";
import { Hind_Siliguri, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ক্ষুদে বিজ্ঞানী — কৌতূহলী মনদের বিজ্ঞান প্ল্যাটফর্ম",
  description:
    "কৌতূহলী মনদের জন্য বিজ্ঞানভিত্তিক শিক্ষা, আবিষ্কার ও এক্সপেরিমেন্ট প্ল্যাটফর্ম।",
  icons: { icon: "/images/brand/logo-mark.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className={`${hindSiliguri.variable} ${notoBengali.variable}`}>
      <body>{children}</body>
    </html>
  );
}
