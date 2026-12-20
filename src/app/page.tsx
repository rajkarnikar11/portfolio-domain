import { About } from "@/components/About";
import { Audience } from "@/components/Audience";
import { Contact } from "@/components/Contact";
import { Familiar } from "@/components/Familiar";
import { Faq } from "@/components/Faq";
import { FixList } from "@/components/FixList";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Steps } from "@/components/Steps";
import { Work } from "@/components/Work";
import { getContent } from "@/lib/content";

export const revalidate = 60;

export default async function Page() {
  const c = await getContent();
  const s = c.settings;
  return (
    <>
      <Header email={s.email} location={s.location} />
      <main>
        <Hero s={s} />
        <Familiar title={s.familiarTitle} closing={s.familiarClosing} cards={c.problems} />
        <Services title={s.servicesTitle} items={c.services} />
        <Work items={c.work} />
        <Audience title={s.audienceTitle} intro={s.audienceIntro} tabs={c.audiences} />
        <About s={s} />
        <FixList title={s.fixTitle} intro={s.fixIntro} items={c.fixes} stats={s.stats} />
        <Steps title={s.stepsTitle} steps={c.steps} />
        <Faq items={c.faqs} />
        <Contact s={s} />
      </main>
      <Footer />
    </>
  );
}
