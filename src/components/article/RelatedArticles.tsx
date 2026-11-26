/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ArticleDetail } from "@/data/articleDetails";
import { Reveal } from "@/components/ui/Reveal";

/** Figma: "Related discoveries" (71:2618) — three tinted cards on #f7fbff. */
export function RelatedArticles({ related }: { related: ArticleDetail["related"] }) {
  return (
    <section className="bg-[#f7fbff] px-4 pt-14 pb-16 sm:pt-16 sm:pb-20 min-[1480px]:px-0">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-9">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Reveal className="flex flex-col gap-2">
            <h2 className="text-[30px] font-semibold text-heading sm:text-[40px]">{related.heading}</h2>
            <p className="text-[19px] text-copy sm:text-[22px]">{related.subheading}</p>
          </Reveal>
          <Link
            href="/#articles"
            className="group inline-flex items-center gap-3 rounded-full bg-brand-orange px-6 py-3 text-[18px] font-medium text-white transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(247,110,72,0.8)] sm:text-[20px]"
          >
            সব লেখা দেখো
            <img
              src="/images/article/arrow-white-20.svg"
              alt=""
              width={20}
              height={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {related.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 100}>
              <a
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-[16px] transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(16,24,65,0.35)]"
                style={{ backgroundColor: item.tint }}
              >
                <span className="relative block h-[258px] overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-110"
                  />
                  <span className="absolute top-5 left-5 rounded-full bg-brand-yellow px-3.5 py-[5px] text-[18px] font-medium text-heading">
                    {item.badge}
                  </span>
                </span>
                <span className="flex flex-1 flex-col gap-4 p-7">
                  <span className="text-[25px] leading-[1.4] font-semibold text-heading lg:text-[29px]">{item.title}</span>
                  <span className="text-[19px] leading-[1.6] text-copy lg:text-[21px]">{item.excerpt}</span>
                  <span className="mt-auto flex items-center justify-between">
                    <span className="text-[18px] text-subtle">{item.readTime}</span>
                    <span className="flex items-center gap-2 text-[20px] font-semibold text-brand-blue">
                      পড়ে দেখো
                      <img
                        src="/images/article/arrow-blue.svg"
                        alt=""
                        width={20}
                        height={20}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
