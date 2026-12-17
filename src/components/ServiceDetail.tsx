import Link from "next/link";
import Blocks, { headingText } from "@/components/Blocks";
import Close from "@/components/Close";
import Faq from "@/components/Faq";
import Headline from "@/components/Headline";
import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import Rich, { resolveHref } from "@/components/Rich";
import { areaServed } from "@/lib/business";
import { SITE } from "@/lib/content";
import type { Photo } from "@/lib/photos";
import { breadcrumbSchema, faqSchema, freeOffers, webPageNode } from "@/lib/schema";
import { sentenceCase } from "@/lib/sentence-case";
import { serviceGuides } from "@/lib/service-guides";
import type { Service } from "@/lib/services-data";
import { getServiceFaq } from "@/lib/services-faq";

type Props = {
  service: Service;
  /** The list this service belongs to: SEO services or IT services. */
  section: { name: string; path: string; list: Service[] };
  photo: Photo;
  tagline: string;
};

/** One service page, the same for SEO and IT services. */
export default function ServiceDetail({ service, section, photo, tagline }: Props) {
  const url = `${SITE}${section.path}/${service.slug}`;
  const faq = getServiceFaq(service.slug);
  const guides = serviceGuides[service.slug]?.slice(0, 4) ?? [];
  const next = section.list[(section.list.indexOf(service) + 1) % section.list.length];
  const secondary = service.heroSecondaryCta;

  const schema = [
    {
      "@context": "https://schema.org",
      ...webPageNode({ url, name: service.titlePlain, description: service.metaDescription, breadcrumb: true, mainEntity: `${url}#service` }),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.titlePlain,
      description: service.metaDescription,
      url,
      serviceType: service.shortName,
      provider: { "@id": `${SITE}/#organization` },
      areaServed,
      offers: freeOffers(),
      mainEntityOfPage: { "@id": `${url}#webpage` },
    },
    {
      ...breadcrumbSchema([
        { name: "Home", url: SITE },
        { name: section.name, url: `${SITE}${section.path}` },
        { name: service.shortName, url },
      ]),
      "@id": `${url}#breadcrumb`,
    },
    ...(faq ? [faqSchema(faq.faqs)] : []),
  ];

  return (
    <>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <Nav />
      <main id="top">
        <PageHero
          trail={[{ name: "Home", href: "/" }, { name: section.name, href: section.path }]}
          title={headingText(service.title)}
          photo={photo}
          tagline={tagline}
        >
          <a className="btn" href="#contact"><span>{service.heroCtaLabel ?? "Get your free audit"}</span></a>
          {secondary && <Link className="btn btn-quiet" href={resolveHref(secondary.href)}><span>{secondary.label}</span></Link>}
        </PageHero>

        <section className="answer">
          <div className="wrap answer-grid">
            <Headline text={faq?.question ?? service.shortName} className="title-md" />
            <div>
              {faq && <p className="answer-key"><Rich text={faq.answer} /></p>}
              <p><Rich text={service.lede} /></p>
            </div>
          </div>
        </section>

        <Blocks blocks={service.blocks} />

        {faq && (
          <Faq title={`${sentenceCase(service.shortName)} questions`} items={faq.faqs} />
        )}

        <section className="closing">
          <div className="wrap">
            <div className="answer-grid">
              <Headline text={headingText(service.cta.heading)} className="title-md" />
              <div>
                <p><Rich text={service.cta.body} /></p>
                <div className="actions">
                  <a className="btn" href="#contact"><span>{service.cta.label}</span></a>
                  {service.cta.secondaryCta && (
                    <Link className="btn btn-quiet" href={resolveHref(service.cta.secondaryCta.href)}><span>{service.cta.secondaryCta.label}</span></Link>
                  )}
                </div>
              </div>
            </div>
            {guides.length > 0 && (
              <div className="answer-grid guides">
                <h2 className="title-sm">Guides on this topic</h2>
                <ul>
                  {guides.map((g) => (
                    <li key={g.slug}><Link className="link" href={`/blog/${g.slug}`}>{g.title}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <Link className="next" href={`${section.path}/${next.slug}`}>
              <span>Next service</span>
              <span className="title-lg">{next.shortName}</span>
            </Link>
          </div>
        </section>

        <Close service={service.shortName} />
      </main>
    </>
  );
}
