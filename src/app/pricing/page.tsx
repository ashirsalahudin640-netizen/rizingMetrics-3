import type { Metadata } from "next";
import Close from "@/components/Close";
import Faq from "@/components/Faq";
import Headline from "@/components/Headline";
import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import Plans from "@/components/Plans";
import { areaServed } from "@/lib/business";
import { AUDIT_URL, SITE, type Plan } from "@/lib/content";
import { pagePhotos } from "@/lib/photos";
import { PLANS } from "@/lib/plans";
import { faqs } from "@/lib/pricing-faq";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

const title = "SEO Pricing From $257/mo, No Contracts | Rizing Metrics";
const social =
  "Transparent monthly SEO and AI visibility plans from $257/mo. No lock-in contracts, cancel anytime, free audit included.";

export const metadata: Metadata = {
  title: { absolute: title },
  description: `${social} Maryland and nationwide USA.`,
  robots: { index: true, follow: true },
  alternates: { canonical: "/pricing" },
  openGraph: {
    title,
    description: social,
    url: "/pricing",
    type: "website",
    siteName: "Rizing Metrics",
    images: [{ url: "/images/performance-bg.png", width: 1920, height: 1280, alt: "Rizing Metrics pricing" }],
  },
};

const ORG = { "@id": `${SITE}/#organization` };
const schema = [
  {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Rizing Metrics SEO & AI Visibility Plans",
    url: `${SITE}/pricing`,
    provider: ORG,
    itemListElement: PLANS.filter((p) => !p.contactOnly).map((p, i) => ({
      "@type": "Offer",
      position: i + 1,
      name: p.name,
      description: p.tagline,
      url: `${SITE}/pricing`,
      price: String(p.monthly),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      areaServed,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.monthly,
        priceCurrency: "USD",
        unitCode: "MON",
        unitText: "MONTH",
        billingIncrement: 1,
      },
      itemOffered: {
        "@type": "Service",
        name: p.name,
        description: p.tagline,
        serviceType: "Search engine optimization",
        provider: ORG,
        areaServed,
      },
    })),
  },
  breadcrumbSchema([{ name: "Home", url: SITE }, { name: "Pricing", url: `${SITE}/pricing` }]),
  faqSchema(faqs),
];

const CTA: Record<string, string> = {
  "starter-growth": "Choose Starter",
  "growth-pro": "Choose Pro",
  "growth-elite": "Ask about Elite",
};

// Contact-only plans drop their price here, on the server, so it never ships.
const plans: Plan[] = PLANS.map((p) => ({
  name: p.name,
  tagline: p.tagline,
  monthly: p.contactOnly ? null : p.monthly,
  yearly: p.contactOnly ? null : p.annualTotal,
  features: p.features,
  cta: CTA[p.slug],
}));

const PAYMENT_METHODS = ["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay", "Google Pay"];

export default function PricingPage() {
  return (
    <>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <Nav />
      <main id="top">
        <PageHero
          trail={[{ name: "Home", href: "/" }]}
          title="Smart growth starts with the right plan"
          photo={pagePhotos.pricing}
          tagline="You're not paying for tasks, you're paying for more local leads. Pick the level of growth your business is ready for."
        >
          <a className="btn" href="#plans"><span>Compare the plans</span></a>
          <a className="btn btn-quiet" href={AUDIT_URL} target="_blank" rel="noopener noreferrer"><span>Run the free AI audit</span></a>
        </PageHero>

        <div className="plans-page">
          <Plans
            full
            plans={plans}
            title="Choose your plan"
            intro="Built for local service businesses: roofers, HVAC, plumbers, remodelers, and other home service pros who compete on local search and reviews."
          />
          <div className="wrap">
            <div className="plans-more">
              <p className="title-sm">Need a custom solution or have specific requirements?</p>
              <a className="link" href="#contact">Talk to us about custom pricing</a>
            </div>
          </div>
        </div>

        <section className="pay">
          <div className="wrap">
            <Headline text="Secure payment via" className="title-md" />
            <ul>
              {PAYMENT_METHODS.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <p>256-bit SSL and PCI DSS compliant.</p>
          </div>
        </section>

        <Faq title="Billing and plan questions" items={faqs} />
        <Close service="Pricing enquiry" />
      </main>
    </>
  );
}
