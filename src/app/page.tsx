import Close from "@/components/Close";
import Faq from "@/components/Faq";
import FigureHero from "@/components/FigureHero";
import Nav from "@/components/Nav";
import Plans from "@/components/Plans";
import ProcessLine from "@/components/ProcessLine";
import SearchStory from "@/components/SearchStory";
import SelfCheck from "@/components/SelfCheck";
import ServiceDeck from "@/components/ServiceDeck";
import { faqs, plans } from "@/lib/content";
import { faqSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <a href="#services" className="skip">Skip to services</a>
      <Nav overNight />
      <main id="top">
        <FigureHero />
        <SearchStory />
        <ServiceDeck />
        <ProcessLine />
        <SelfCheck />
        <Plans plans={plans} title="Plans from $257 a month" />
        <Faq title="Straight answers" items={faqs} />
        <Close />
      </main>
    </>
  );
}
