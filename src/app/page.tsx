import { SiteHeader } from "@/components/sections/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { Categories } from "@/components/sections/Categories";
import { Articles } from "@/components/sections/Articles";
import { PlayAndLearn } from "@/components/sections/PlayAndLearn";
import { About } from "@/components/sections/About";
import { Community } from "@/components/sections/Community";
import { Impact } from "@/components/sections/Impact";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Categories />
        <Articles />
        <PlayAndLearn />
        <About />
        <Community />
        <Impact />
      </main>
      <SiteFooter />
    </>
  );
}
