import type { Metadata } from "next";
import Close from "@/components/Close";
import FeatureRows from "@/components/FeatureRows";
import Headline from "@/components/Headline";
import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import { areaServed } from "@/lib/business";
import { SITE } from "@/lib/content";
import { itHubCopy, itServices } from "@/lib/it-services-data";
import { breadcrumbSchema } from "@/lib/schema";

const title = "IT and Software Development Services | Rizing Metrics";
const description =
  "Web applications, APIs, cloud infrastructure, databases and AI integration, built by a small senior development team in Maryland, working across the United States.";
const images = ["/images/hero-3.jpg"];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/it-services" },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: "/it-services", type: "website", siteName: "Rizing Metrics", images },
  twitter: { card: "summary_large_image", title, description, images },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "IT and Development Services by Rizing Metrics",
    itemListElement: itServices.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE}/it-services/${s.slug}`,
      item: {
        "@type": "Service",
        "@id": `${SITE}/it-services/${s.slug}#service`,
        name: s.shortName,
        description: s.metaDescription,
        url: `${SITE}/it-services/${s.slug}`,
        provider: { "@id": `${SITE}/#organization` },
        areaServed,
      },
    })),
  },
  breadcrumbSchema([{ name: "Home", url: SITE }, { name: "IT services", url: `${SITE}/it-services` }]),
];

export default function ItServicesPage() {
  return (
    <>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <Nav />
      <main id="top">
        <PageHero
          trail={[{ name: "Home", href: "/" }]}
          title="Software, APIs and cloud systems built by a small senior team"
          photo={{ src: "/images/hero-3.jpg", alt: "A developer working through code across two screens", icon: "wrench" }}
          tagline={`${itServices.length} development services. Maryland-based, working across the United States.`}
        >
          <a className="btn" href="#contact"><span>Start a conversation</span></a>
          <a className="btn btn-quiet" href="#what-we-build"><span>See what we build</span></a>
        </PageHero>

        <section className="answer">
          <div className="wrap answer-grid">
            <Headline text="What IT services cover" className="title-md" />
            <div>
              <p className="answer-key">
                IT services cover the design, building, integration and maintenance of the software and infrastructure a
                business depends on. That includes custom web applications, APIs connecting separate systems, databases,
                cloud hosting and deployment, and the integration of AI capabilities into existing workflows.
              </p>
              <p>
                Most businesses do not need all of it. They need one thing fixed or built, and they need whoever builds it
                to understand how it fits with everything already running.
              </p>
              <p>
                Our development team is five to six engineers. You deal with the people writing your software rather than
                with an account manager relaying messages to a team you never meet.
              </p>
            </div>
          </div>
        </section>

        <FeatureRows
          id="what-we-build"
          title={`What we build, in ${itServices.length} services`}
          rows={itServices.map((s) => ({
            href: `/it-services/${s.slug}`,
            title: s.shortName,
            body: (
              <>
                <p className="answer-key">{itHubCopy[s.slug]?.tagline ?? s.lede}</p>
                {itHubCopy[s.slug] && <p>{itHubCopy[s.slug].body}</p>}
              </>
            ),
          }))}
        />

        <section className="answer">
          <div className="wrap answer-grid">
            <Headline text="IT services in Maryland and across the United States" className="title-md" />
            <div>
              <p className="answer-key">
                Rizing Metrics provides IT services to businesses in St. Mary&apos;s County, Calvert County and Charles
                County, and to companies across the United States.
              </p>
              <p>
                Development work is not limited by distance the way local search is. Most projects run remotely, and the
                same standards apply whether a client is twenty miles away or on the other coast.
              </p>
            </div>
          </div>
        </section>

        <Close service="IT services" />
      </main>
    </>
  );
}
