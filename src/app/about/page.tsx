import type { Metadata } from "next";
import Blocks, { Reader } from "@/components/Blocks";
import Close from "@/components/Close";
import FactCards from "@/components/FactCards";
import FeatureRows from "@/components/FeatureRows";
import Headline from "@/components/Headline";
import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import { approach, audiences, principles, services, story, whyUs } from "@/lib/about";
import { AUDIT_URL, SITE } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { pagePhotos } from "@/lib/photos";
import type { Block } from "@/lib/services-data";

const title = "About Rizing Metrics | AI SEO Agency in Maryland";
const description =
  "Learn about Rizing Metrics, a Maryland-based AI SEO agency helping businesses improve visibility across Google, local search, and AI-powered search.";
const image = "/images/about-hero.png";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "/about",
    type: "website",
    siteName: "Rizing Metrics",
    images: [{ url: image, width: 1280, height: 853, alt: "Rizing Metrics" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE}/about`,
    name: title,
    description,
    primaryImageOfPage: SITE + image,
    about: { "@type": "Organization", "@id": `${SITE}/#organization`, name: "Rizing Metrics", url: SITE },
  },
  // Add `image` and `sameAs` once a headshot and profile are supplied.
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE}/about#muhammad-waqas`,
    name: "Muhammad Waqas",
    jobTitle: "CEO & Founder",
    worksFor: { "@id": `${SITE}/#organization` },
    url: `${SITE}/about`,
  },
  breadcrumbSchema([{ name: "Home", url: SITE }, { name: "About", url: `${SITE}/about` }]),
];

const heading = (text: string) => ({ pre: text, accent: "" });

const storyBlocks = story.map((s) => ({ type: "prose" as const, eyebrow: "", heading: heading(s.title), paragraphs: s.body, point: s.point }));

const approachBlocks = approach.map((s) =>
  s.questions
    ? { type: "prose-list" as const, eyebrow: "", heading: heading(s.title), paragraphs: s.body, items: s.questions, closing: s.after ? [s.after] : [] }
    : { type: "prose" as const, eyebrow: "", heading: heading(s.title), paragraphs: s.body },
);

const reach: Block[] = [
  {
    type: "prose-list",
    eyebrow: "",
    heading: heading("Built for growing businesses."),
    paragraphs: [
      "Rizing Metrics works with businesses that want to build a stronger and more sustainable presence in search. Our work is particularly suited to:",
    ],
    items: audiences,
    closing: [
      "Every business has a different market, customer base, competitive environment, and set of priorities.",
      "For that reason, we do not believe in applying the exact same SEO strategy to every company.",
      "A local business in Maryland may need a very different strategy from an e-commerce company competing across the United States.",
      "The strategy should reflect the business.",
    ],
  },
  {
    type: "prose",
    eyebrow: "",
    heading: heading("Maryland is where we are based. The United States is where we work."),
    paragraphs: [
      "Rizing Metrics is a Maryland-based AI SEO agency working with businesses across the United States.",
      "Our Maryland roots are in St. Mary's County, Calvert County, Charles County, and Southern Maryland, but our services are not limited to these areas. We work with businesses in communities, cities, and markets across the country.",
      "Whether you serve a local community, operate across multiple states, or serve customers nationwide, our strategy starts with understanding your business, your market, and how your customers search.",
      "From Maryland to markets across the United States, Rizing Metrics helps businesses build stronger search visibility.",
      "Being based in Maryland gives us a strong understanding of the importance of local relevance, reputation, reviews, geographic signals, and community-level search, while supporting businesses that compete across regional and national markets.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <Nav />
      <main id="top">
        <PageHero
          trail={[{ name: "Home", href: "/" }]}
          title="We are an AI SEO agency built for modern search"
          photo={pagePhotos.about}
          tagline="Maryland-based, helping businesses improve their visibility across Google, local search, and AI-powered search."
        >
          <a className="btn" href="#contact"><span>Book a strategy call</span></a>
          <a className="btn btn-quiet" href="#muhammad-waqas"><span>Meet the founder</span></a>
        </PageHero>

        <section className="statement">
          <div className="wrap">
            <Headline
              className="title-lg"
              text="We combine search engine optimization with AI Visibility strategies to help businesses become easier to discover, understand, and trust."
            />
            <div className="answer-grid">
              <p className="answer-key">
                Our approach is built around a simple idea: search is changing, and businesses need to be prepared for
                more than one way of being discovered online.
              </p>
              <div>
                <p>
                  We help businesses strengthen their organic search presence, improve local visibility, and build a
                  clearer digital presence across the growing AI search ecosystem.
                </p>
                <p>
                  Our services include AI Visibility Optimization, Organic SEO Services, Local SEO, Technical SEO,
                  Google Business Profile Optimization, Answer Engine Optimization, Link Building &amp; Digital PR, and
                  Website SEO Audit.
                </p>
                <p>Based in Maryland. Serving businesses across the United States.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="muhammad-waqas" className="founder">
          <div className="wrap founder-grid">
            <div className="founder-name">
              <p>CEO &amp; Founder</p>
              <Headline as="h2" text="Muhammad Waqas" className="title-lg" />
            </div>
            <div className="founder-copy">
              <h3 className="title-md">A vision for businesses that are easy to find, wherever customers look.</h3>
              <p>
                Muhammad Waqas founded and leads Rizing Metrics with a simple standard: every business we work with
                should be easy to find, easy to understand and easy to trust, wherever its customers search.
              </p>
              <p>
                For years, that meant Google. Today it also means Google Maps, and the AI assistants people now ask for
                recommendations, such as ChatGPT, Gemini and Perplexity. Muhammad&apos;s view is that this shift does
                not call for a new bag of tricks. It calls for doing the fundamentals properly, then making sure a
                business is described clearly and consistently everywhere those tools look.
              </p>
              <p className="answer-key">That vision shapes how the whole agency works.</p>
            </div>
          </div>
        </section>

        <FeatureRows
          title="Four principles, one standard"
          intro="Under his leadership, Rizing Metrics serves businesses in Southern Maryland and across the United States with one standard for all of them: real work, honestly reported, that makes a business more visible in modern search."
          rows={principles}
        />

        <Reader blocks={storyBlocks} title="Why Rizing Metrics exists" />

        <FactCards title="What makes Rizing Metrics different." items={whyUs.map((w) => ({ title: w.title, body: w.desc }))} />

        <FeatureRows
          title="Search and AI visibility, in one place."
          intro="Rizing Metrics provides search and AI visibility services designed to help businesses build a stronger presence across Google and AI-powered search."
          rows={services.map((s) => ({ href: s.href, title: s.title, body: <p>{s.desc}</p> }))}
        />

        <Blocks blocks={reach} />

        <Reader blocks={approachBlocks} title="How we approach SEO and AI Visibility" />

        <section className="closing">
          <div className="wrap">
            <div className="answer-grid">
              <Headline text="Search will continue to evolve." className="title-lg" />
              <div>
                <p>
                  Google will remain an important part of how people find businesses, products, and services. Local
                  search, maps, social platforms, marketplaces, and AI assistants will also influence how people
                  research their options.
                </p>
                <p>For businesses, that means search visibility cannot be viewed through a single channel.</p>
                <p>
                  A strong digital presence needs to be clear, useful, technically sound, relevant, and supported by
                  credible information.
                </p>
                <p>That is what Rizing Metrics helps businesses build.</p>
                <p>
                  We help companies strengthen their visibility today while preparing for the ways people will search
                  tomorrow.
                </p>
                <p className="answer-key">
                  Google visibility matters. AI Visibility matters. Your business needs a strategy for both.
                </p>
              </div>
            </div>
            <div className="answer-grid">
              <h2 className="title-md">
                Do you know how your business appears when potential customers search on Google or ask an AI assistant?
              </h2>
              <div>
                <p>
                  An AI Visibility Assessment can help identify how your business is currently represented, where
                  visibility opportunities may exist, and which areas deserve attention.
                </p>
                <div className="actions">
                  <a className="btn" href={AUDIT_URL} target="_blank" rel="noopener noreferrer"><span>Request an AI Visibility Assessment</span></a>
                  <a className="btn btn-quiet" href="#contact"><span>Book a Strategy Call</span></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Close />
      </main>
    </>
  );
}
