import Link from "next/link";
import Close from "./Close";
import FactCards from "./FactCards";
import FeatureRows from "./FeatureRows";
import Headline from "./Headline";
import Nav from "./Nav";
import PageHero from "./PageHero";
import { services } from "@/lib/services-data";
import { hubCopy } from "@/lib/services-hub";

type Props = {
  /** The area's name, as the breadcrumb and the closing form call it. */
  market: string;
  title: string;
  tagline: string;
  photo: { src: string; alt: string };
  heading: string;
  answer: string;
  body: string[];
  stats: { value: string; label: string }[];
  statsTitle: string;
  areasTitle: string;
  areas: string;
  /** The other area page, linked at the end of the coverage section. */
  other: { name: string; href: string };
};

/** A page for one area the agency works in: what search looks like there, and what we do about it. */
export default function MarketPage({ market, title, tagline, photo, heading, answer, body, stats, statsTitle, areasTitle, areas, other }: Props) {
  return (
    <>
      <Nav />
      <main id="top">
        <PageHero trail={[{ name: "Home", href: "/" }]} title={title} tagline={tagline} photo={{ ...photo, icon: "pin" }}>
          <a className="btn" href="#contact"><span>Get a free audit</span></a>
          <Link className="btn btn-quiet" href="/pricing"><span>See plans and pricing</span></Link>
        </PageHero>

        <section className="answer">
          <div className="wrap answer-grid">
            <Headline text={heading} className="title-md" />
            <div>
              <p className="answer-key">{answer}</p>
              {body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <FactCards title={statsTitle} items={stats.map((s) => ({ title: s.value, body: s.label }))} />

        <FeatureRows
          title={`What we do for businesses in ${market}`}
          rows={services.map((s) => ({
            href: `/services/${s.slug}`,
            title: s.shortName,
            body: <p className="answer-key">{hubCopy[s.slug]?.tagline ?? s.lede}</p>,
          }))}
        />

        <section className="answer">
          <div className="wrap answer-grid">
            <Headline text={areasTitle} className="title-md" />
            <div>
              <p className="answer-key">{areas}</p>
              <p>
                Working somewhere else? See our page for <Link href={other.href}>{other.name}</Link>.
              </p>
            </div>
          </div>
        </section>

        <Close service={`SEO in ${market}`} />
      </main>
    </>
  );
}
