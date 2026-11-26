/**
 * All copy for the landing page, taken verbatim from the Figma design.
 * Keep text here so sections stay purely presentational.
 */

export type Topic = "biology" | "physics" | "body" | "robotics";

export const topicLabel: Record<Topic, string> = {
  biology: "প্রাণিবিজ্ঞান",
  physics: "পদার্থবিজ্ঞান",
  body: "শরীরবিজ্ঞান",
  robotics: "রোবোটিক্স",
};

export const navLinks = [
  { label: "আর্কাইভ", icon: "/images/icons/book-open.svg", href: "/#articles" },
  { label: "ভিডিও ল্যাব", icon: "/images/icons/circle-play.svg", href: "/video-lab" },
  { label: "কুইজ জোন", icon: "/images/icons/trophy.svg", href: "/quiz-zone" },
  {
    label: "বিজ্ঞান পণ্য ও বই",
    icon: "/images/icons/shopping-cart.svg",
    href: "https://bookmark.com.bd",
    /** Partner shop — opens in a new tab. */
    external: true,
  },
  { label: "বিজ্ঞান ক্লাব", icon: "/images/icons/users.svg", href: "/science-club" },
];

export type HeroCard = {
  topic: Topic;
  title: string;
  image: string;
  /** Bottom gradient strength from the design (0 = none). */
  shade: number;
  /** Detail page slug (see data/articleDetails.ts), when one exists. */
  slug?: string;
};

export const heroCards: HeroCard[] = [
  {
    topic: "biology",
    title: "বাদুড়ের চোখ আছে কিন্তু চোখে দেখে না, এটা কি সত্য?",
    image: "/images/hero/card-base.png",
    shade: 0.5,
    slug: "bat-eyes",
  },
  {
    topic: "physics",
    title: "মহাকাশে গেলেই কি বয়স কমে যাবে? টাইম ডাইলেশনের মজার হিসাব",
    image: "/images/hero/card-2.png",
    shade: 0,
  },
  {
    topic: "body",
    title: "পানির ভেতর থেকে চোখে ঝাপসা দেখায় কেন?",
    image: "/images/hero/card-3.png",
    shade: 0.64,
  },
  {
    topic: "robotics",
    title: "রোবট কীভাবে মানুষের মতো চিন্তা করে?",
    image: "/images/hero/card-4.png",
    shade: 0.5,
  },
];

export const categories = [
  { slug: "home-experiments", title: "ঘরে বসে এক্সপেরিমেন্ট", image: "/images/categories/experiment.png" },
  { slug: "space", title: "মহাকাশ ও জ্যোতির্বিদ্যা", image: "space" }, // layered artwork, see Categories.tsx
  { slug: "robotics", title: "রোবোটিক্স ও প্রযুক্তি", image: "/images/categories/robotics.png" },
  { slug: "biology", title: "জীববিজ্ঞান ও প্রাণিজগৎ", image: "/images/categories/biology.png" },
  { slug: "physics-chemistry", title: "মজার পদার্থ ও রসায়ন", image: "/images/categories/chemistry.png" },
  { slug: "human-body", title: "মানবদেহ ও সাইকোলজি", image: "/images/categories/human-body.png" },
] as const;

export const articleFilters = ["সবচেয়ে জনপ্রিয়", "নতুন রহস্য", "৩ মিনিটে পড়া"];

export type Article = {
  topic: Topic;
  title: string;
  body: string[];
  author: string;
  /** Image layers, bottom → top. */
  images: string[];
  /** Tinted panel colour behind the text. */
  tint: string;
  /** Badge font size differs slightly between rows in the design. */
  badgeSize?: 16 | 17;
  /** Detail page slug (see data/articleDetails.ts), when one exists. */
  slug?: string;
  /** Category slug (see `categories`) — used by /categories/[slug]. */
  category: string;
  /** Publish date (ISO). Only the bat article's date is real; the rest are placeholders. */
  date: string;
};

const rainBody =
  "আকাশের বাতাসে ভেসে থাকা মেঘ আসলে ছোট ছোট পানির ফোঁটার দল! এসব পানির ফোঁটা যখন এক হয়ে অনেক ভারী ও ঠান্ডা হয়ে যায়, তখন বাতাস আর তাদের ধরে রাখতে পারে না। আর তখনই তারা মেঝের দিকে বৃষ্টির ফোটা হয়ে ঝরে পড়ে।";
const antBody =
  "পিপড়ারা হাঁটার সময় মাটিতে এক ধরণের বিশেষ মিষ্টি গন্ধ ছড়িয়ে দিয়ে যায়! পিছনের পিপড়ারা তাদের অ্যান্টেনা বা শুঁড় দিয়ে সেই গন্ধ শুঁকে শুঁকে খুব সুন্দরভাবে সারিবদ্ধ হয়ে চলে। তাই তারা কখনোই পথ হারিয়ে ফেলে না।";

export const articles: Article[] = [
  {
    topic: "physics",
    title: "বাদুড়ের চোখ আছে কিন্তু চোখে দেখে না, এটা কি সত্য?",
    category: "biology",
    date: "2026-10-18",
    body: [
      "না, কথাটি সত্যি নয়। বাদুড়ের চোখ আছে এবং তারা চোখে দেখতে পায়।",
      "তবে অধিকাংশ বাদুড় রাতে শিকার ধরা ও পথচলার জন্য চোখের চেয়ে ‘ইকোলোকেশন’ (শব্দতরঙ্গ ছড়িয়ে তার প্রতিধ্বনি শোনা)..",
    ],
    author: "নূর হাসান",
    slug: "bat-eyes",
    images: ["/images/articles/bat.png"],
    tint: "#e8f2ff",
    badgeSize: 17,
  },
  {
    topic: "biology",
    title: "জোনাকি পোকা রাতে জ্বলে কেন?",
    category: "biology",
    date: "2026-10-09",
    body: [
      "জোনাকি পোকার পেটের ভেতর এক চমৎকার জাদু তৈরি হয়! তাদের শরীরে থাকা বিশেষ কিছু রাসায়নিক পদার্থ বাতাসের সাথে মিশে সুন্দর আলো ছড়ায়। এই আলো ব্যবহার করে তারা রাতে নিজেদের বন্ধুদের সাথে সহজে কথা বলে এবং সংকেত পাঠায়।",
    ],
    author: "নূর হাসান",
    images: ["/images/articles/firefly.png"],
    tint: "#edffe2",
    badgeSize: 17,
  },
  {
    topic: "biology",
    title: "মেঘ থেকে কীভাবে বৃষ্টি পড়ে?",
    category: "physics-chemistry",
    date: "2026-10-02",
    body: [rainBody],
    author: "নূর হাসান",
    images: ["/images/articles/rain.png"],
    tint: "#fff3f1",
    badgeSize: 17,
  },
  {
    topic: "physics",
    title: "পিপড়ারা কীভাবে এক সারিতে হাঁটে?",
    category: "biology",
    date: "2026-09-21",
    body: [antBody],
    author: "নূর হাসান",
    images: ["/images/articles/ant.png"],
    tint: "#fffadf",
    badgeSize: 17,
  },
  {
    topic: "body",
    title: "ছায়া কেন ছোট-বড় হয়?",
    category: "physics-chemistry",
    date: "2026-09-12",
    body: [rainBody],
    author: "নূর হাসান",
    images: ["/images/articles/shadow-base.png", "/images/articles/shadow.png"],
    tint: "#e8f2ff",
    badgeSize: 16,
  },
  {
    topic: "robotics",
    title: "গাছের পাতা সবুজ দেখায় কেন?",
    category: "biology",
    date: "2026-09-03",
    body: [antBody],
    author: "নূর হাসান",
    images: ["/images/articles/leaf.png"],
    tint: "#edffe2",
    badgeSize: 16,
  },
];

export const quiz = {
  badge: "🏆 আজকের চ্যালেঞ্জ",
  question: "কোন প্রাণীটি ডিম পাড়ার পর সাধারণত অল্প সময়ের মধ্যেই মারা যায়?",
  options: ["A. নীল তিমি", "B. অক্টোপাস", "C. উড়ুক্কু টিকটিকি", "D. সামুদ্রিক কচ্ছপ"],
  answerIndex: 1,
};

/**
 * Leaderboard avatars are crops of one shared illustration sprite.
 * `art` is the sprite box (w/h) and its offset inside the 56px avatar,
 * exactly as positioned in Figma.
 */
export const leaderboard = [
  {
    rank: 1,
    name: "আরিয়ান রহমান",
    school: "ঢাকা রেসিডেন্সিয়াল মডেল কলেজ",
    xp: "1,250 XP",
    badge: "মহাকাশ অভিযাত্রী",
    medal: "#ffb31e",
    art: { w: 1292.766, h: 2382.979, x: -873.96, y: -1272.51 },
  },
  {
    rank: 2,
    name: "মেহজাবিন তাসনিম",
    school: "ভিকারুননিসা নূন স্কুল",
    xp: "980 XP",
    badge: "কুইজ মাস্টার",
    medal: "#b1bed1",
    art: { w: 1240, h: 2285.714, x: -837.14, y: -1290.29 },
  },
  {
    rank: 3,
    name: "তানভীর ইকবাল",
    school: "নটর ডেম কলেজ",
    xp: "870 XP",
    badge: "বিজ্ঞান অনুরাগী",
    medal: "#f28359",
    art: { w: 1320.87, h: 2434.783, x: -893.56, y: -1449.91 },
  },
];

export const studyTopics = [
  "স্বাস্থ্যসম্মত ও পরিচ্ছন্ন পরিবেশ",
  "তত্ত্বাবধানে দৈনন্দিন কার্যক্রম",
  "বিশ্রাম ও নিরিবিলি সময়",
  "বাইরে খেলার বিশাল জায়গা",
  "শিশুবান্ধব সুযোগ-সুবিধা",
];

export const stats = [
  { value: 3000, display: "৩,০০০+", label: "শিক্ষার্থীদের সংখ্যা" },
  { value: 30, display: "৩০+", label: "শিক্ষক ও কর্মী" },
  { value: 20, display: "২০+", label: "অভিজ্ঞতা" },
];

/** `labelWidth` = the fixed label box width from Figma, so pills match exactly. */
export const ctaButtons = [
  { label: "অনুদান দিন", bg: "#d1dcfa", labelWidth: 93.69 },
  { label: "ভর্তি নিন", bg: "#f7d0bd", labelWidth: 111.66 },
  { label: "কোর্স দেখুন", bg: "#d5df5d", labelWidth: 113.14 },
];

export const footerColumns = [
  {
    heading: "প্রোগ্রাম",
    links: ["হোম", "ক্যাম্প", "ব্লগ", "কর্মশালা", "যোগাযোগ", "স্বেচ্ছাসেবক"],
  },
  {
    heading: "সংস্থা",
    links: ["পরীক্ষা", "ক্যাম্প বিবরণ", "অনুদান", "অনুদান বিবরণ", "কিট", "কিট বিবরণ"],
    extra: ["শিক্ষক", "শিক্ষক বিবরণ", "কোর্স", "কোর্স বিবরণ", "ইভেন্ট", "ইভেন্ট বিবরণ"],
  },
  {
    heading: "সংগঠন",
    links: ["আমাদের সম্পর্কে", "মিশন", "দল", "প্রশ্ন", "গ্যালারি"],
  },
  {
    heading: "সম্পর্ক",
    links: ["নীতিমালা", "গোপনীয়তা", "সহযোগিতা", "স্বপ্ন", "সংবাদ"],
  },
];
