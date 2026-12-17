import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks, { headingText } from "@/components/Blocks";
import Close from "@/components/Close";
import Faq from "@/components/Faq";
import Headline from "@/components/Headline";
import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import Rich, { resolveHref } from "@/components/Rich";
import { areaServed } from "@/lib/business";
import { SITE } from "@/lib/content";
import { servicePhotos } from "@/lib/photos";
import { breadcrumbSchema, faqSchema, freeOffers, webPageNode } from "@/lib/schema";
import { sentenceCase } from "@/lib/sentence-case";
import { serviceGuides } from "@/lib/service-guides";
import { getService, services } from "@/lib/services-data";
import { getServiceFaq } from "@/lib/services-faq";
import { hubCopy } from "@/lib/services-hub";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  const { metaTitle: title, metaDescription: description, image, titlePlain } = service;
  const url = `/services/${service.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title, description, url, type: "website", siteName: "Rizing Metrics", images: [{ url: image, alt: titlePlain }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const url = `${SITE}/services/${service.slug}`;
  const faq = getServiceFaq(service.slug);
  const guides = serviceGuides[service.slug]?.slice(0, 4) ?? [];
  const next = services[(services.indexOf(service) + 1) % services.length];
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
        { name: "Services", url: `${SITE}/services` },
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
          trail={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }]}
          title={headingText(service.title)}
          photo={servicePhotos[service.slug]}
          tagline={hubCopy[service.slug].tagline}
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
                    <li key={g.slug}><a className="link" href={`${SITE}/blog/${g.slug}`}>{g.title}</a></li>
                  ))}
                </ul>
              </div>
            )}
            <Link className="next" href={`/services/${next.slug}`}>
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
