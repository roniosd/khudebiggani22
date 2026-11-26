/**
 * Quiz Zone — copy taken verbatim from Figma node 160:2 ("Quiz Zone").
 * The daily question itself is shared with the landing page (`quiz` in content.ts).
 */

export const today = {
  label: "আজকের চ্যালেঞ্জ",
  date: "২০ নভেম্বর ২০২৬",
  topic: "প্রাণিজগৎ",
  meta: "১টি প্রশ্ন  •  সঠিক উত্তরে ৫০ XP",
  xp: 50,
};

export const howToSteps = [
  { title: "লগইন করো", text: "তোমার প্রোফাইলে পয়েন্ট জমা হবে।" },
  { title: "উত্তর বেছে নাও", text: "ভেবে দেখো, তারপর উত্তর জমা দাও।" },
  { title: "শিখতে থাকো", text: "প্রতিদিন খেলো, মাসের সেরাদের তালিকায় ওঠো।" },
];

export const topTen = {
  title: "সেরা ১০ ক্ষুদে বিজ্ঞানী",
  subtitle: "নভেম্বর ২০২৬  •  অর্জিত XP অনুযায়ী",
  participants: [
    { name: "আরিয়ান রহমান", school: "ঢাকা রেসিডেন্সিয়াল মডেল কলেজ", xp: "1,250 XP" },
    { name: "মেহজাবিন তাসনিম", school: "ভিকারুননিসা নূন স্কুল", xp: "980 XP" },
    { name: "তানভীর ইকবাল", school: "নটর ডেম কলেজ", xp: "870 XP" },
    { name: "সাদিয়া ইসলাম", school: "ঢাকা", xp: "820 XP" },
    { name: "রাফসান আহমেদ", school: "চট্টগ্রাম", xp: "780 XP" },
    { name: "নুসরাত জাহান", school: "রাজশাহী", xp: "740 XP" },
    { name: "আদিব হাসান", school: "খুলনা", xp: "690 XP" },
    { name: "ফারিহা রহমান", school: "সিলেট", xp: "650 XP" },
    { name: "সামির হোসেন", school: "বরিশাল", xp: "610 XP" },
    { name: "তাসনিয়া আক্তার", school: "রংপুর", xp: "580 XP" },
  ],
};

/** Rank chip colours for the top three (gold / silver / bronze). */
export const medalColors = ["#ffb31e", "#b1bed1", "#f76e48"];

/**
 * Monthly winners, keyed by month. Avatars are crops of illustrations/sprite.png:
 * `art` is the sprite box and its offset inside the 96px circle, exactly as in Figma.
 */
export const monthlyWinners: { month: string; winners: Winner[] }[] = [
  {
    month: "অক্টোবর ২০২৬",
    winners: [
      {
        place: "১ম স্থান",
        name: "আরিয়ান রহমান",
        school: "ঢাকা রেসিডেন্সিয়াল মডেল কলেজ",
        xp: "1,250 XP",
        badge: "মহাকাশ অভিযাত্রী",
        tint: "#fffadf",
        pill: "#f9d30c",
        art: { w: 2216.17, h: 4085.106, x: -1498.21, y: -2181.45 },
      },
      {
        place: "২য় স্থান",
        name: "মেহজাবিন তাসনিম",
        school: "ভিকারুননিসা নূন স্কুল",
        xp: "980 XP",
        badge: "কুইজ মাস্টার",
        tint: "#e8f2ff",
        pill: "#d1dcfa",
        art: { w: 2125.714, h: 3918.367, x: -1435.1, y: -2211.92 },
      },
      {
        place: "৩য় স্থান",
        name: "তানভীর ইকবাল",
        school: "নটর ডেম কলেজ",
        xp: "870 XP",
        badge: "বিজ্ঞান অনুরাগী",
        tint: "#edffe2",
        pill: "#ffc8b8",
        art: { w: 2264.348, h: 4173.913, x: -1531.82, y: -2485.57 },
      },
    ],
  },
];

export type Winner = {
  place: string;
  name: string;
  school: string;
  xp: string;
  badge: string;
  tint: string;
  pill: string;
  art: { w: number; h: number; x: number; y: number };
};

export const nextWeek = {
  title: "পরের সপ্তাহের কুইজের পড়াশোনা",
  subtitle: "আগে একটু পড়ে নাও, পরের চ্যালেঞ্জে এগিয়ে থাকো।",
  week: "২৩–২৯ নভেম্বর ২০২৬",
  topicLine: "বিষয়: পরিবেশ ও সুস্থ জীবন",
  lessons: [
    "পরিষ্কার পরিবেশে সুস্থ থাকি",
    "জীবাণু ছড়ায় কীভাবে?",
    "সঠিকভাবে হাত ধোয়ার বিজ্ঞান",
    "নিরাপদ পানি কেন জরুরি?",
    "বর্জ্য ফেলব কোথায়?",
  ],
  meta: "৫টি পাঠ  •  পড়তে প্রায় ১৫ মিনিট",
  cta: "পড়া শুরু করো",
  /** "পড়া শুরু করো" opens the first lesson; each topic opens its own lesson (see studyCourse). */
  href: "/quiz-zone/study/clean-environment",
};

/* ---------------------------------------------------------------------------------------------
 * Next week's study course — Figma node 160:326 ("Quiz study reader"), route /quiz-zone/study/[lesson]
 * Only lesson 1 has content in the design; lessons without `body` show a "coming soon" panel.
 * ------------------------------------------------------------------------------------------- */

export type LessonBody = {
  intro: string;
  image: { src: string; alt: string; caption: string };
  sections: { heading: string; paragraphs: string[] }[];
  habits: { heading: string; items: { title: string; text: string }[] };
  remember: { title: string; text: string };
  reflect: { title: string; text: string };
};

export type Lesson = { slug: string; title: string; minutes: number; author: string; body?: LessonBody };

export const studyCourse = {
  title: "পরিবেশ ও সুস্থ জীবন",
  meta: "৫টি পাঠ  •  প্রায় ১৫ মিনিট  •  ২৩–২৯ নভেম্বর ২০২৬",
  lessons: [
    {
      slug: "clean-environment",
      title: "পরিষ্কার পরিবেশে সুস্থ থাকি",
      minutes: 3,
      author: "ক্ষুদে বিজ্ঞানী টিম",
      body: {
        intro:
          "তোমার পড়ার টেবিল, স্কুলের শ্রেণিকক্ষ আর খেলার মাঠ—সবই তোমার পরিবেশের অংশ। চারপাশ পরিষ্কার রাখার ছোট ছোট অভ্যাস আমাদের সুস্থ থাকতে সাহায্য করে।",
        image: {
          src: "/images/study/kids.png",
          alt: "আলো-ঝলমলে শ্রেণিকক্ষে হাত বাড়িয়ে খেলছে দুই শিশু",
          caption: "পরিষ্কার, আলো-বাতাসপূর্ণ শ্রেণিকক্ষ শেখার জন্য আরামদায়ক পরিবেশ তৈরি করে।",
        },
        sections: [
          {
            heading: "পরিবেশ বলতে কী বুঝি?",
            paragraphs: [
              "আমাদের চারপাশের বাতাস, পানি, মাটি, গাছপালা, মানুষ আর ঘরবাড়ি মিলেই পরিবেশ। আমরা কোথায় থাকি, কী পানি পান করি আর কীভাবে বর্জ্য ফেলি—এসবের সঙ্গে আমাদের স্বাস্থ্যের সম্পর্ক আছে।",
            ],
          },
          {
            heading: "পরিষ্কার থাকলে কী লাভ?",
            paragraphs: [
              "সব জীবাণু ক্ষতিকর নয়। তবে কিছু জীবাণু অসুস্থতার কারণ হতে পারে। ময়লা হাত, দূষিত পানি বা খাবারের মাধ্যমে সেগুলো শরীরে ঢুকতে পারে। তাই শুধু দেখতে পরিষ্কার হলেই সব সময় নিরাপদ বলা যায় না—সঠিক পরিচ্ছন্নতার অভ্যাসও জরুরি।",
            ],
          },
        ],
        habits: {
          heading: "আজ থেকেই তিনটি ছোট অভ্যাস",
          items: [
            { title: "নিজের জায়গা গুছিয়ে রাখি", text: "পড়া বা খেলা শেষে জিনিসপত্র ঠিক জায়গায় রাখি।" },
            { title: "সাবান দিয়ে হাত ধুই", text: "খাওয়ার আগে ও শৌচাগার ব্যবহারের পরে হাত ধুই।" },
            { title: "নির্দিষ্ট পাত্রে বর্জ্য ফেলি", text: "খাবারের উচ্ছিষ্ট আর কাগজ মেঝে বা রাস্তায় না ফেলি।" },
          ],
        },
        remember: {
          title: "মনে রাখি",
          text: "পরিষ্কার মানেই জীবাণুমুক্ত নয়। সুস্থ থাকতে পরিচ্ছন্ন পরিবেশের সঙ্গে সাবান দিয়ে হাত ধোয়া ও নিরাপদ পানি ব্যবহারের অভ্যাসও দরকার।",
        },
        reflect: {
          title: "একটু ভেবে দেখো",
          text: "তোমার শ্রেণিকক্ষ বা বাড়ির কোন জায়গাটি আরও পরিষ্কার রাখা যায়? আজ সেখানে তুমি কোন ছোট কাজটি করতে পারো?",
        },
      },
    },
    { slug: "how-germs-spread", title: "জীবাণু ছড়ায় কীভাবে?", minutes: 3, author: "ক্ষুদে বিজ্ঞানী টিম" },
    { slug: "handwashing-science", title: "সঠিকভাবে হাত ধোয়ার বিজ্ঞান", minutes: 3, author: "ক্ষুদে বিজ্ঞানী টিম" },
    { slug: "safe-water", title: "নিরাপদ পানি কেন জরুরি?", minutes: 3, author: "ক্ষুদে বিজ্ঞানী টিম" },
    { slug: "where-to-throw-waste", title: "বর্জ্য ফেলব কোথায়?", minutes: 3, author: "ক্ষুদে বিজ্ঞানী টিম" },
  ] as Lesson[],
};

export const lessonHref = (slug: string) => `/quiz-zone/study/${slug}`;
