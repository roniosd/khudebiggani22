/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lessonHref, studyCourse, type Lesson } from "@/data/quizZone";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { LessonSidebar, MarkComplete } from "@/components/quiz/LessonProgress";

const bn = (n: number) => n.toLocaleString("bn-BD");
const bn2 = (n: number) => bn(n).padStart(2, "০");
const total = studyCourse.lessons.length;

export function generateStaticParams() {
  return studyCourse.lessons.map((l) => ({ lesson: l.slug }));
}

function find(slug: string) {
  const index = studyCourse.lessons.findIndex((l) => l.slug === slug);
  return index === -1 ? null : { lesson: studyCourse.lessons[index], index };
}

export async function generateMetadata({ params }: PageProps<"/quiz-zone/study/[lesson]">): Promise<Metadata> {
  const hit = find((await params).lesson);
  if (!hit) return {};
  return {
    title: `${hit.lesson.title} — ${studyCourse.title} | ক্ষুদে বিজ্ঞানী`,
    description: hit.lesson.body?.intro ?? `${studyCourse.title}: পরের সপ্তাহের কুইজের পড়াশোনা।`,
  };
}

/** Figma: "Quiz study reader" (160:326). */
export default async function LessonPage({ params }: PageProps<"/quiz-zone/study/[lesson]">) {
  const hit = find((await params).lesson);
  if (!hit) notFound();
  const { lesson, index } = hit;
  const next = studyCourse.lessons[index + 1];

  return (
    <>
      <SiteHeader />
      <main>
        {/* Figma "Site navigation" band (122px) under the fixed nav pill */}
        <div id="top" className="h-[122px] bg-brand-deep" />

        {/* Figma "Study course heading" (160:328) */}
        <section className="bg-[#f7fbff] px-4 pt-[26px] pb-7 min-[1480px]:px-0">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-5">
            <div>
              <nav aria-label="ব্রেডক্রাম্ব" className="text-[16px] leading-[1.5] text-subtle sm:text-[18px]">
                <Link href="/quiz-zone" className="transition-colors duration-300 hover:text-brand-navy">
                  কুইজ জোন
                </Link>
                <span aria-hidden className="mx-2.5">›</span>
                <Link href="/quiz-zone#next-week" className="transition-colors duration-300 hover:text-brand-navy">
                  পরের সপ্তাহের পড়াশোনা
                </Link>
              </nav>
              <h1 className="mt-1.5 text-[32px] leading-[1.5] font-semibold text-heading sm:mt-[16px] sm:text-[42px]">{studyCourse.title}</h1>
              <p className="mt-2 text-[18px] leading-[1.5] whitespace-pre-wrap text-copy sm:text-[21px]">{studyCourse.meta}</p>
            </div>
            <Link
              href="/quiz-zone"
              className="group mb-[34px] flex h-[54px] items-center gap-2 rounded-full border border-line bg-white px-6 text-[19px] leading-[1.5] font-medium text-brand-deep transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-[0_8px_20px_-12px_rgba(16,44,131,0.6)] sm:text-[21px]"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
              কুইজ জোনে ফিরে যাও
            </Link>
          </div>
        </section>

        {/* Figma "Study reading area" (160:329): 360 sidebar + 120 gap + 960 article */}
        <section className="bg-white px-4 pt-10 pb-[72px] sm:pt-14 min-[1480px]:px-0">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-12 lg:flex-row lg:items-start lg:gap-10 xl:gap-[120px]">
            <aside className="w-full shrink-0 lg:sticky lg:top-[120px] lg:w-[360px]">
              <LessonSidebar current={lesson.slug} />
              <Link
                href="/quiz-zone#next-week"
                className="group mt-[39px] hidden items-center gap-2 text-[20px] leading-[1.5] text-subtle transition-colors hover:text-brand-navy lg:flex"
              >
                <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
                সব পাঠ এক জায়গায়
              </Link>
            </aside>

            <article className="min-w-0 flex-1 animate-fade-in">
              <div className="sm:px-10">
                <p className="text-[17px] leading-[1.4] font-medium whitespace-pre-wrap text-brand-blue sm:text-[18px]">
                  {`পাঠ ${bn2(index + 1)} / ${bn2(total)}  •  ${studyCourse.title}`}
                </p>
                <h2 className="mt-4 text-[34px] leading-[1.35] font-semibold text-heading sm:text-[48px]">{lesson.title}</h2>
                <p className="mt-[18px] text-[18px] leading-[1.5] whitespace-pre-wrap text-subtle sm:text-[19px]">
                  {`${lesson.author}  •  ${bn(lesson.minutes)} মিনিটের পাঠ`}
                </p>
              </div>

              {lesson.body ? <LessonContent body={lesson.body} /> : <ComingSoon />}

              <div className="mt-10 sm:px-10">
                <hr className="border-line" />
                <div className="mt-[30px]">
                  <MarkComplete slug={lesson.slug} />
                </div>
                <NextLesson next={next} index={index} />
              </div>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

const paragraph = "text-[19px] leading-[1.85] text-copy sm:text-[21px] lg:text-[24px]";
const h3 = "text-[26px] leading-[1.4] font-semibold text-heading sm:text-[32px]";

function LessonContent({ body }: { body: NonNullable<Lesson["body"]> }) {
  return (
    <>
      <p className="mt-9 text-[20px] leading-[1.7] text-copy sm:px-10 sm:text-[23px] lg:text-[26px]">{body.intro}</p>

      <figure className="mt-[30px]">
        <div className="relative h-[260px] overflow-hidden rounded-[14px] sm:h-[460px]">
          <img
            src={body.image.src}
            alt={body.image.alt}
            className="absolute inset-0 size-full object-cover object-[50%_3.2%] transition-transform duration-[1.2s] ease-out-soft hover:scale-105"
          />
        </div>
        <figcaption className="mt-5 text-[16px] leading-[1.5] text-subtle sm:px-10 sm:text-[18px]">{body.image.caption}</figcaption>
      </figure>

      <div className="sm:px-10">
        {body.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h3 className={h3}>{s.heading}</h3>
            {s.paragraphs.map((p) => (
              <p key={p} className={`mt-4 ${paragraph}`}>
                {p}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-10">
          <h3 className={h3}>{body.habits.heading}</h3>
          <ol className="mt-5 flex flex-col gap-4">
            {body.habits.items.map((item, i) => (
              <li key={item.title} className="group flex gap-4 sm:gap-4">
                <span className="w-9 shrink-0 text-[22px] leading-[1.5] font-semibold text-brand-blue transition-transform duration-300 group-hover:scale-125 sm:text-[24px]">
                  {bn(i + 1)}
                </span>
                <span>
                  <span className="block text-[21px] leading-[1.5] font-semibold text-heading sm:text-[24px]">{item.title}</span>
                  <span className="block text-[18px] leading-[1.7] text-copy sm:text-[23px]">{item.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <aside className="mt-9 rounded-[14px] bg-tint-yellow px-6 pt-5 pb-6">
          <p className="text-[23px] leading-[1.4] font-semibold text-heading sm:text-[26px]">{body.remember.title}</p>
          <p className="mt-3 text-[18px] leading-[1.7] text-copy sm:text-[23px]">{body.remember.text}</p>
        </aside>

        <section className="mt-9">
          <h3 className="text-[25px] leading-[1.4] font-semibold text-heading sm:text-[30px]">{body.reflect.title}</h3>
          <p className={`mt-3 ${paragraph} lg:leading-[1.8]`}>{body.reflect.text}</p>
        </section>
      </div>
    </>
  );
}

function ComingSoon() {
  return (
    <div className="mt-9 flex flex-col items-center gap-3 rounded-[14px] bg-tint-sky px-6 py-16 text-center sm:mx-10">
      <span className="text-[44px]">📚</span>
      <p className="text-[24px] font-semibold text-heading sm:text-[28px]">এই পাঠটি শীঘ্রই আসছে!</p>
      <p className="max-w-[560px] text-[18px] leading-[1.6] text-copy sm:text-[20px]">
        আমরা পাঠটি তৈরি করছি। ততক্ষণে আগের পাঠগুলো পড়ে নাও, আর পরের সপ্তাহের কুইজের জন্য তৈরি থাকো।
      </p>
    </div>
  );
}

function NextLesson({ next, index }: { next?: Lesson; index: number }) {
  const href = next ? lessonHref(next.slug) : "/quiz-zone#daily-quiz";
  return (
    <Link
      href={href}
      className="group mt-[38px] flex items-center justify-between gap-6 rounded-[14px] bg-tint-sky px-6 py-5 transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:bg-tint-blue hover:shadow-[0_16px_32px_-20px_rgba(16,44,131,0.5)]"
    >
      <span>
        <span className="block text-[17px] leading-[1.5] font-medium whitespace-pre-wrap text-subtle sm:text-[18px]">
          {next ? `পরের পাঠ  •  ${bn2(index + 2)} / ${bn2(total)}` : "সব পাঠ শেষ!"}
        </span>
        <span className="mt-1.5 block text-[24px] leading-[1.45] font-semibold text-heading sm:text-[30px]">
          {next ? next.title : "এবার কুইজে নিজেকে যাচাই করো"}
        </span>
      </span>
      <span aria-hidden className="text-[36px] font-medium text-brand-blue transition-transform duration-300 group-hover:translate-x-2">
        →
      </span>
    </Link>
  );
}
