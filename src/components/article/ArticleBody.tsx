/* eslint-disable @next/next/no-img-element */
import type { ArticleBlock, ArticleDetail } from "@/data/articleDetails";
import { ShareActions } from "./ShareActions";

const paragraph = "text-[19px] leading-[1.85] text-copy sm:text-[21px] lg:text-[24px]";
const h2 = "text-[26px] leading-[1.4] font-semibold text-heading lg:text-[32px]";

function Block({ block }: { block: ArticleBlock }) {
  if (block.type === "section") {
    return (
      <section id={block.id} className="flex scroll-mt-[120px] flex-col gap-4">
        <h2 className={h2}>{block.heading}</h2>
        {block.paragraphs.map((p) => (
          <p key={p} className={paragraph}>
            {p}
          </p>
        ))}
      </section>
    );
  }

  if (block.type === "steps") {
    return (
      <figure className="flex flex-col gap-6 rounded-[16px] bg-tint-sky p-6 sm:p-7">
        <figcaption className="text-[22px] font-semibold text-brand-navy lg:text-[24px]">{block.title}</figcaption>
        <ol className="flex flex-col gap-5 md:flex-row md:items-center">
          {block.steps.map((step, i) => (
            <li key={step.label} className="group flex flex-1 items-center gap-3">
              <div className="flex flex-1 flex-col gap-2.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-full text-[20px] font-semibold text-brand-navy transition-transform duration-300 ease-out-soft group-hover:scale-110"
                    style={{ backgroundColor: step.marker }}
                  >
                    {(i + 1).toLocaleString("bn-BD")}
                  </span>
                  <span className="text-[20px] font-semibold whitespace-nowrap text-heading lg:text-[22px]">{step.label}</span>
                </div>
                <p className="text-[17px] text-copy lg:text-[18px]">{step.text}</p>
              </div>
              {i < block.steps.length - 1 && (
                <img
                  src="/images/article/step-arrow.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="hidden shrink-0 transition-transform duration-300 group-hover:translate-x-1 md:block"
                />
              )}
            </li>
          ))}
        </ol>
      </figure>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <h2 className={h2}>{block.heading}</h2>
      <div className="group relative h-[300px] overflow-hidden rounded-[24px] sm:h-[480px]">
        <img
          src={block.image}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[rgba(7,27,77,0.33)]" />
        {/* Placeholder: the design has no video source yet. */}
        <button
          type="button"
          aria-label={`ভিডিও চালাও: ${block.title}`}
          className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full bg-brand-orange transition-all duration-300 ease-out-soft hover:scale-110 hover:shadow-[0_0_0_12px_rgba(247,110,72,0.3)] sm:size-[84px]"
        >
          <img src="/images/article/play.svg" alt="" width={32} height={32} />
        </button>
        <div className="absolute bottom-5 left-5 flex max-w-[760px] flex-col gap-1.5 pr-24 sm:bottom-[30px] sm:left-8">
          <p className="hidden text-brand-yellow sm:block sm:text-[18px]">{block.kicker}</p>
          <p className="text-[20px] font-semibold text-white sm:text-[32px]">{block.title}</p>
        </div>
        <span className="absolute right-5 bottom-5 rounded-[8px] bg-[rgba(8,29,73,0.8)] px-3 py-[5px] text-[16px] text-white sm:right-8 sm:bottom-[30px] sm:text-[18px]">
          {block.duration}
        </span>
      </div>
      <p className="text-[17px] text-subtle lg:text-[18px]">{block.caption}</p>
    </section>
  );
}

/** Figma: "Article" column (71:2481) — 960px wide, 36px between blocks. */
export function ArticleBody({ article }: { article: ArticleDetail }) {
  return (
    <article className="flex min-w-0 flex-1 flex-col gap-9">
      <figure className="flex flex-col gap-3.5">
        <img
          src={article.hero.src}
          alt={article.hero.alt}
          className="h-[280px] w-full rounded-[24px] object-cover sm:h-[500px]"
        />
        <figcaption className="text-[16px] leading-[1.5] text-subtle sm:text-[18px]">{article.hero.caption}</figcaption>
      </figure>

      <p className={paragraph}>{article.intro}</p>

      <aside className="flex gap-4 rounded-[16px] bg-tint-blue p-6 sm:gap-5 sm:p-7">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-blue">
          <img src="/images/article/check.svg" alt="" width={26} height={26} />
        </span>
        <div className="flex flex-1 flex-col gap-2">
          <p className="text-[22px] font-semibold text-brand-navy lg:text-[27px]">{article.quickAnswer.title}</p>
          <p className="text-[18px] leading-[1.65] text-copy sm:text-[20px] lg:text-[23px]">{article.quickAnswer.body}</p>
        </div>
      </aside>

      {article.blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}

      <aside className="flex flex-col gap-3 rounded-[16px] bg-tint-yellow p-6 sm:p-7">
        <p className="text-[22px] font-semibold text-heading lg:text-[27px]">{article.takeaway.title}</p>
        <p className={paragraph}>{article.takeaway.body}</p>
      </aside>

      <div className="flex flex-col gap-2">
        <p className="text-[20px] font-semibold text-heading">আরও জানতে ও তথ্যসূত্র</p>
        <div className="text-[16px] leading-[1.7] text-subtle sm:text-[18px]">
          {article.sources.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-5 border-y border-line py-6">
        <ul className="flex flex-wrap gap-2.5">
          {article.tags.map((tag) => (
            <li key={tag}>
              <a
                href="#"
                className="inline-flex rounded-full bg-tint-blue px-3.5 py-[7px] text-[17px] text-brand-navy transition-colors duration-300 hover:bg-brand-navy hover:text-white sm:text-[18px]"
              >
                {tag}
              </a>
            </li>
          ))}
        </ul>
        <ShareActions title={article.title} />
      </div>
    </article>
  );
}
