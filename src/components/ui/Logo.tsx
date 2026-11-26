/* eslint-disable @next/next/no-img-element */

type LogoProps = {
  /** Which exported wordmark to use (they differ in colour per background). */
  variant?: "white" | "dark" | "about";
  className?: string;
};

const wordmarks = {
  white: "/images/brand/wordmark-white.svg",
  dark: "/images/brand/wordmark-dark.svg",
  about: "/images/brand/wordmark-about.svg",
};

/** Brand lock-up: ring + mark (61×62) and the "ক্ষুদে বিজ্ঞানী" wordmark (148×37). */
export function Logo({ variant = "white", className = "" }: LogoProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span className="relative block h-[61.66px] w-[61.362px] shrink-0">
        <img
          src="/images/brand/logo-ring.svg"
          alt=""
          width={49.4473}
          height={49.4473}
          className="absolute top-[5.96px] left-[5.96px]"
        />
        <img
          src="/images/brand/logo-mark.png"
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      </span>
      <img
        src={wordmarks[variant]}
        alt="ক্ষুদে বিজ্ঞানী"
        width={148.003}
        height={37}
        className="shrink-0"
      />
    </span>
  );
}
