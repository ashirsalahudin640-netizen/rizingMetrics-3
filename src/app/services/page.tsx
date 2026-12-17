import type { Metadata } from "next";
import Blocks from "@/components/Blocks";
import Close from "@/components/Close";
import Faq from "@/components/Faq";
import FeatureRows from "@/components/FeatureRows";
import Headline from "@/components/Headline";
import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import { areaServed } from "@/lib/business";
import { SITE } from "@/lib/content";
import { pagePhotos } from "@/lib/photos";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { services, type Block } from "@/lib/services-data";
import { approach, combos, faqs, hubCopy, whoWeWorkWith, whyRizingMetrics } from "@/lib/services-hub";

const title = "SEO & AI Search Services From $257/mo | Rizing Metrics";
const description =
  "SEO services from Rizing Metrics: AI visibility, organic SEO, SEO content, local SEO, technical SEO, AEO and digital PR. Monthly plans, no contracts.";
const images = ["/images/hero-2.png"];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services" },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: "/services", type: "website", siteName: "Rizing Metrics", images },
  twitter: { card: "summary_large_image", title, description, images },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SEO & AI Visibility Services by Rizing Metrics",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE}/services/${s.slug}`,
      item: {
        "@type": "Service",
        "@id": `${SITE}/services/${s.slug}#service`,
        name: s.shortName,
        description: s.metaDescription,
        url: `${SITE}/services/${s.slug}`,
        provider: { "@id": `${SITE}/#organization` },
        areaServed,
      },
    })),
  },
  breadcrumbSchema([{ name: "Home", url: SITE }, { name: "Services", url: `${SITE}/services` }]),
  faqSchema(faqs),
];

const card = (c: { title: string; desc: string }, i: number) => ({ num: String(i + 1), icon: "search" as const, ...c });

const blocks: Block[] = [
  { type: "steps", eyebrow: "", heading: { pre: "Our approach to", accent: "SEO" }, items: approach.map((a) => ({ label: a.title, desc: a.desc })) },
  {
    type: "bullets",
    eyebrow: "",
    heading: { pre: "One search strategy. Multiple areas of", accent: "focus", post: "." },
    intro:
      "SEO rarely fits into one category. A technical issue can affect organic visibility. Weak local signals can limit local discovery. Poor content structure can make information harder to understand. A lack of relevant external references can limit authority. That is why our services can work independently or as part of a broader SEO strategy.",
    items: combos.map((c) => ({ title: c.parts.map((p) => p.label).join(" + "), desc: c.desc })),
  },
  {
    type: "prose",
    eyebrow: "",
    heading: { pre: "Maryland-based. Serving businesses across the", accent: "United States", post: "." },
    paragraphs: [
      "Rizing Metrics is a Maryland-based AI SEO agency working with businesses across the United States.",
      "Our Maryland roots are in St. Mary's County, Calvert County, Charles County, and Southern Maryland, but our services are not limited to these areas. We work with businesses in communities, cities, and markets across the country.",
      "Whether you serve a local community, operate across multiple states, or serve customers nationwide, our strategy starts with understanding your business, your market, and how your customers search.",
      "From Maryland to markets across the United States, Rizing Metrics helps businesses build stronger search visibility.",
    ],
    ctaLink: { label: "Talk to Rizing Metrics", href: "/contact" },
  },
  {
    type: "cards",
    eyebrow: "",
    heading: { pre: "Who we work", accent: "with" },
    intro: "Our SEO services are designed for businesses that want to build or improve their search visibility in the United States.",
    items: whoWeWorkWith.map(card),
  },
  {
    type: "cards",
    eyebrow: "",
    heading: { pre: "Why businesses choose", accent: "Rizing Metrics" },
    items: whyRizingMetrics.map(card),
  },
];

export default function ServicesPage() {
  return (
    <>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <Nav />
      <main id="top">
        <PageHero
          trail={[{ name: "Home", href: "/" }]}
          title="SEO services built for modern search"
          photo={pagePhotos.services}
          tagline="Nine services, one strategy. Maryland-based, working across the United States."
        >
          <a className="btn" href="#contact"><span>Talk to an SEO specialist</span></a>
          <a className="btn btn-quiet" href="#our-seo-services"><span>Explore our services</span></a>
        </PageHero>

        <section className="answer">
          <div className="wrap answer-grid">
            <Headline text="SEO that goes beyond rankings" className="title-md" />
            <div>
              <p className="answer-key">
                A strong search strategy is not built around one ranking or one platform. Your website needs to be
                technically sound, useful to people, understandable to search engines, and structured around the way
                your customers actually search.
              </p>
              <p>
                Rizing Metrics provides SEO services that bring these areas together, from organic SEO and technical
                optimization to local search, AI visibility, Answer Engine Optimization, digital PR, and website
                audits.
              </p>
              <p>
                People now discover businesses through traditional search results, Google Maps, local listings,
                AI-powered search experiences, direct answers, industry publications, and other digital sources. That
                means your search strategy needs to account for the full picture.
              </p>
              <p>
                At Rizing Metrics, we look at how your business is represented across search and the broader digital
                ecosystem. We combine technical SEO, content, local search, authority, and AI visibility to build a
                stronger foundation for long-term search growth.
              </p>
            </div>
          </div>
        </section>

        <FeatureRows
          id="our-seo-services"
          title="Our nine services"
          rows={services.map((s) => ({
            href: `/services/${s.slug}`,
            title: s.shortName,
            body: (
              <>
                <p className="answer-key">{hubCopy[s.slug].tagline}</p>
                {hubCopy[s.slug].paragraphs.map((p) => <p key={p}>{p}</p>)}
              </>
            ),
          }))}
        />

        <Blocks blocks={blocks} />

        <Faq title="Questions about our services" items={faqs} />
        <Close />
      </main>
    </>
  );
}
