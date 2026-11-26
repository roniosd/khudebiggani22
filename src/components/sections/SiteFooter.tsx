import Link from "next/link";
import { footerColumns } from "@/data/content";
import { Logo } from "@/components/ui/Logo";
import { Newsletter } from "./Newsletter";

/* Brand glyphs (the design uses Font Awesome Brands icons). */
const socials = [
  {
    label: "X",
    path: "M14.2 10.6 21.5 2h-1.7l-6.4 7.4L8.3 2H2.5l7.7 11.1L2.5 22h1.7l6.7-7.8 5.4 7.8h5.8l-7.9-11.4Zm-2.4 2.7-.8-1.1L4.8 3.3h2.7l5 7.1.8 1.1 6.5 9.3h-2.7l-5.3-7.5Z",
    active: true,
  },
  {
    label: "LinkedIn",
    path: "M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z",
  },
  {
    label: "Instagram",
    path: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 3.8c2.67 0 2.99.01 4.04.06 2.71.12 3.98 1.41 4.1 4.1.05 1.05.06 1.37.06 4.04s-.01 2.99-.06 4.04c-.12 2.69-1.38 3.98-4.1 4.1-1.05.05-1.37.06-4.04.06s-2.99-.01-4.04-.06c-2.72-.12-3.98-1.42-4.1-4.1C3.81 14.99 3.8 14.67 3.8 12s.01-2.99.06-4.04c.12-2.69 1.38-3.98 4.1-4.1C9.01 3.81 9.33 3.8 12 3.8ZM12 2c-2.72 0-3.06.01-4.12.06-3.63.17-5.65 2.18-5.82 5.82C2.01 8.94 2 9.28 2 12s.01 3.06.06 4.12c.17 3.63 2.18 5.65 5.82 5.82 1.06.05 1.4.06 4.12.06s3.06-.01 4.12-.06c3.62-.17 5.65-2.18 5.82-5.82.05-1.06.06-1.4.06-4.12s-.01-3.06-.06-4.12c-.16-3.62-2.18-5.65-5.82-5.82C15.06 2.01 14.72 2 12 2Z",
  },
  {
    label: "Facebook",
    path: "M9.2 8.2H6.5V12h2.7v10h4.1V12h3.3l.4-3.8h-3.7V6.6c0-.9.2-1.3 1.1-1.3h2.6V1h-3.3C10.4 1 9.2 2.6 9.2 5.4v2.8Z",
  },
];

const linkClass =
  "inline-block text-[18px] leading-[27px] tracking-[-0.18px] text-white transition-all duration-300 hover:translate-x-1 hover:text-brand-yellow";
const headingClass = "text-[18px] leading-[14px] text-brand-yellow uppercase";

/**
 * Figma: "Background" (71:3038) — navy footer, page y 8304, height 794.
 */
export function SiteFooter() {
  const [program, org, team, relation] = footerColumns;

  return (
    <footer className="relative bg-brand-navy px-4 pt-[90px] pb-[30px] text-white md:px-[100px]">
      <div className="mx-auto max-w-[1720px]">
        <div className="flex flex-col gap-10 border-b border-white/8 pb-[64px] opacity-97 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[560px] text-[34px] leading-[1.33] font-medium tracking-[1px] sm:text-[48px] sm:leading-[64px]">
            শিশুদের বিজ্ঞান শিক্ষায়
            <br />
            সুযোগ তৈরি করা।
          </p>
          <Newsletter />
        </div>

        <div className="mt-[60px] grid grid-cols-2 opacity-97 gap-y-10 sm:grid-cols-3 xl:grid-cols-[417.91fr_282.07fr_246.75fr_327.8fr_269.16fr_176.31fr] xl:gap-y-0">
          <div className="col-span-2 sm:col-span-3 xl:col-span-1">
            <p className={headingClass}>যোগাযোগ</p>
            <ul className="mt-[35px] flex flex-col gap-5 text-[18px] leading-[18px] tracking-[-0.18px]">
              <li>
                <a href="mailto:hello@khudebiggani.org" className="transition-colors hover:text-brand-yellow">
                  hello@khudebiggani.org
                </a>
              </li>
              <li>
                <a href="tel:+8801700000000" className="transition-colors hover:text-brand-yellow">
                  +880 17 0000 0000
                </a>
              </li>
              <li>
                ঢাকা, বাংলাদেশ
                <br />
                (ঠিকানা প্লেসহোল্ডার)
              </li>
            </ul>
          </div>

          <FooterList heading={program.heading} links={program.links} />
          <FooterList heading={org.heading} links={org.links} />
          <FooterList heading={" "} links={org.extra ?? []} hideHeadingOnMobile />
          <FooterList heading={team.heading} links={team.links} />
          <FooterList heading={relation.heading} links={relation.links} />
        </div>

        <div className="relative mt-[86px] flex flex-col items-center gap-5 rounded-[40px] bg-[#f8f8f6] px-5 py-3 text-[#481427] md:h-[85px] md:flex-row md:justify-between md:rounded-[100px] md:pr-[29px] md:pl-[19px]">
          <Link href="/#top" className="transition-transform duration-300 hover:scale-[1.03]">
            <Logo variant="dark" />
          </Link>

          <ul className="flex gap-3 md:absolute md:left-[34.69%]">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href="#"
                  aria-label={s.label}
                  className={`flex size-[45px] items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:bg-brand-coral hover:text-white ${
                    s.active ? "bg-white text-[#481427]" : "bg-[#eaeaea] text-brand-coral"
                  }`}
                >
                  <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden>
                    <path d={s.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>

          <p className="text-[16px] leading-6 tracking-[-0.16px]">
            ©{" "}
            <Link href="/#top" className="text-brand-blue underline">
              খুদেবিজ্ঞানী ২০২৬
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({
  heading,
  links,
  hideHeadingOnMobile = false,
}: {
  heading: string;
  links: readonly string[];
  hideHeadingOnMobile?: boolean;
}) {
  return (
    <div>
      <p className={`${headingClass} ${hideHeadingOnMobile ? "hidden xl:block" : ""}`}>{heading}</p>
      <ul className={`flex flex-col gap-2 ${hideHeadingOnMobile ? "xl:mt-[35px]" : "mt-[35px]"}`}>
        {links.map((l) => (
          <li key={l}>
            <a href="#" className={linkClass}>
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
