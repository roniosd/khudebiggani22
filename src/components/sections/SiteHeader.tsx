"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/content";
import { Logo } from "@/components/ui/Logo";

/**
 * Floating navy pill nav (Figma "Group 3").
 * At rest it matches the design exactly (top: 22px, h: 78px).
 * Once the page scrolls it sticks to the top with a soft shadow.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  /** Page links (not "/#section" anchors) are highlighted yellow on their own page, as in the Video Lab design. */
  /** External links (the book shop) open in a new tab. */
  const newTab = (external?: boolean) => (external ? { target: "_blank", rel: "noopener noreferrer" } : {});
  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 z-50 px-4 transition-[top] duration-500 ease-out-soft ${
        scrolled ? "top-3" : "top-[22px]"
      }`}
    >
      <nav
        aria-label="প্রধান মেনু"
        className={`relative mx-auto flex h-[78px] max-w-[1440px] items-center justify-between rounded-[70px] bg-brand-navy pr-5 pl-[23px] transition-shadow duration-500 ${
          scrolled ? "shadow-[0_18px_40px_-18px_rgba(10,38,131,0.75)]" : ""
        }`}
      >
        <Link href="/#top" className="transition-transform duration-300 hover:scale-[1.03]">
          <Logo variant="white" />
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                {...newTab(link.external)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`group relative flex items-center gap-[7px] text-[16px] leading-[1.35] font-semibold whitespace-nowrap ${
                  isActive(link.href) ? "text-brand-yellow" : "text-white"
                }`}
              >
                <img
                  src={link.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                />
                {link.label}
                <span className="absolute -bottom-1.5 left-[27px] h-0.5 w-0 rounded-full bg-brand-yellow transition-all duration-300 group-hover:w-[calc(100%-27px)]" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Account — icon only, shown where it can't collide with the centred links */}
          <Link
            href="/login"
            aria-label="লগইন"
            title="লগইন / নতুন অ্যাকাউন্ট"
            aria-current={pathname === "/login" || pathname === "/signup" ? "page" : undefined}
            className={`hidden size-11 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 max-lg:flex min-[1480px]:flex ${
              pathname === "/login" || pathname === "/signup" ? "bg-brand-yellow/25" : "bg-white/10"
            }`}
          >
            <img src="/images/icons/users.svg" alt="" width={20} height={20} />
          </Link>
          <Link
            href="/science-club/register"
            className="group hidden h-[50px] items-center gap-2.5 rounded-[32px] bg-brand-orange px-[22px] text-[16px] leading-[1.35] font-bold whitespace-nowrap text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(247,110,72,0.8)] sm:flex"
          >
            ক্ষুদে বিজ্ঞানী হও
            <img
              src="/images/icons/arrow-right-white.svg"
              alt=""
              width={20}
              height={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "মেনু বন্ধ করো" : "মেনু খোলো"}
            onClick={() => setOpen((v) => !v)}
            className="flex size-11 flex-col items-center justify-center gap-1.5 rounded-full bg-white/10 lg:hidden"
          >
            <span className={`h-0.5 w-5 bg-white transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-white transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`mx-auto mt-2 max-w-[1440px] origin-top overflow-hidden rounded-[28px] bg-brand-navy transition-all duration-400 ease-out-soft lg:hidden ${
          open ? "max-h-[420px] scale-y-100 opacity-100" : "pointer-events-none max-h-0 scale-y-95 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 p-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                {...newTab(link.external)}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[17px] font-semibold transition-colors hover:bg-white/10 ${
                  isActive(link.href) ? "text-brand-yellow" : "text-white"
                }`}
              >
                <img src={link.icon} alt="" width={20} height={20} />
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
