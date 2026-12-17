// Shared JSON-LD builders. Entities are tied together by @id so every page
// describes ONE Organization (dual-typed ProfessionalService) and ONE WebSite
// instead of restating them.
//
//   Every page (root layout) -> baseGraph(): Organization + WebSite
//   Each page                -> its own WebPage / Service / Article node, which
//                               references these by @id
//
// SITE_URL is the www host because that is the canonical host the site
// redirects to; @ids must use the same host as the canonical URLs.
import { business, identitySchema, hasLocalIdentity, SITE_URL } from "@/lib/business";
import { services } from "@/lib/services-data";

/** The IT service pages live only on the current site; the catalog still names them. */
const itServices = [
  {
    "slug": "api-development",
    "shortName": "API Development"
  },
  {
    "slug": "wordpress-development",
    "shortName": "WordPress Development"
  },
  {
    "slug": "custom-web-application-development",
    "shortName": "Web Application Development"
  },
  {
    "slug": "cloud-application-development",
    "shortName": "Cloud Development"
  },
  {
    "slug": "full-stack-development",
    "shortName": "Full-Stack Development"
  },
  {
    "slug": "nodejs-development",
    "shortName": "Node.js Development"
  },
  {
    "slug": "react-development",
    "shortName": "React Development"
  },
  {
    "slug": "database-development",
    "shortName": "Database Development"
  },
  {
    "slug": "nextjs-development",
    "shortName": "Next.js Development"
  },
  {
    "slug": "ai-integration",
    "shortName": "AI Integration"
  },
  {
    "slug": "ecommerce-development",
    "shortName": "E-Commerce Development"
  },
  {
    "slug": "shopify-development",
    "shortName": "Shopify Development"
  },
  {
    "slug": "aws-development",
    "shortName": "AWS Development"
  }
];

export const ORG_ID = `${SITE_URL}/#organization`;
/** One dual-typed node now, so the old LocalBusiness @id resolves to the same entity. */
export const LOCAL_BUSINESS_ID = ORG_ID;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const AUDIT_URL = "https://audit.rizingmetrics.com";

const description =
  "AI SEO agency based in Lexington Park, Maryland, helping businesses across the United States rank on Google and get cited by ChatGPT, Gemini and Perplexity.";

function serviceCatalog(name: string, base: string, list: { slug: string; shortName: string }[]) {
  return {
    "@type": "OfferCatalog",
    name,
    itemListElement: list.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${SITE_URL}/${base}/${s.slug}#service`,
        name: s.shortName,
        url: `${SITE_URL}/${base}/${s.slug}`,
      },
    })),
  };
}

/**
 * The single business entity: Organization + ProfessionalService (a LocalBusiness
 * subtype). Local fields are only emitted once real NAP exists. Returned without
 * @context so it can sit inside a @graph.
 */
export function organizationNode() {
  const { name, url, logo, image, email, areaServed, sameAs, address, telephone, geo, hasMap } =
    identitySchema() as Record<string, unknown>;
  return {
    "@type": hasLocalIdentity ? ["Organization", "ProfessionalService"] : "Organization",
    "@id": ORG_ID,
    name,
    legalName: business.legalName,
    alternateName: [...business.alternateName],
    url,
    logo: { "@type": "ImageObject", url: logo, contentUrl: logo },
    image,
    description,
    slogan: business.slogan,
    email,
    ...(telephone ? { telephone } : {}),
    ...(address ? { address } : {}),
    ...(geo ? { geo } : {}),
    ...(hasMap ? { hasMap } : {}),
    ...(hasLocalIdentity && { priceRange: business.priceRange }),
    ...(hasLocalIdentity &&
      business.openingHours.length > 0 && {
        openingHoursSpecification: business.openingHours.map((o) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: o.days,
          opens: o.opens,
          closes: o.closes,
        })),
      }),
    // The WhatsApp line is its own ContactPoint, named as such, so it is declared
    // without being mistaken for the business telephone (NAP) above.
    contactPoint: [
      {
        "@type": "ContactPoint",
        name: "Sales and Support",
        contactType: "customer support",
        email: business.email,
        ...(business.telephone && { telephone: business.telephone }),
        areaServed: "US",
        availableLanguage: "English",
      },
      {
        "@type": "ContactPoint",
        name: "WhatsApp",
        contactType: "customer support",
        telephone: business.whatsapp,
        areaServed: "US",
        availableLanguage: "English",
      },
    ],
    sameAs,
    areaServed,
    knowsAbout: [...business.serviceType, "Search Engine Optimization", "Web Development", "AI Integration"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Rizing Metrics Services",
      itemListElement: [
        serviceCatalog("SEO and AI Visibility Services", "services", services),
        serviceCatalog("IT Development Services", "it-services", itServices),
      ],
    },
    ...(business.foundingDate && { foundingDate: business.foundingDate }),
    founder: { "@id": `${SITE_URL}/about#muhammad-waqas` },
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: business.name,
    url: SITE_URL,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-US",
    description: "SEO, Local SEO, and AI Visibility for Maryland businesses and national USA brands.",
    // No SearchAction: the site has no search.
  };
}

/** Standalone Organization with @context. */
export function organizationSchema() {
  return { "@context": "https://schema.org", ...organizationNode() };
}

export function websiteSchema() {
  return { "@context": "https://schema.org", ...websiteNode() };
}

/** Injected on EVERY page from the root layout, server-rendered in <head>. */
export function baseGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), websiteNode()],
  };
}

/** The two free offers a service page can reference. Both are advertised in the site CTAs. */
export function freeOffers() {
  return [
    {
      "@type": "Offer",
      name: "Free AI Audit",
      description: "Free AI visibility audit of your website. No login required.",
      url: AUDIT_URL,
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      seller: { "@id": ORG_ID },
    },
    {
      "@type": "Offer",
      name: "Free 15-Minute Consultation",
      description: "A free 15-minute call to discuss your search visibility goals.",
      url: `${SITE_URL}/contact`,
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      seller: { "@id": ORG_ID },
    },
  ];
}

/** WebPage node for the current page, linked to the WebSite and Organization. */
export function webPageNode(opts: {
  url: string;
  name: string;
  description?: string;
  type?: string;
  /** Set when the page also emits a BreadcrumbList with `@id: ${url}#breadcrumb`. */
  breadcrumb?: boolean;
  /** @id of the page's primary entity, e.g. `${url}#service`. */
  mainEntity?: string;
}) {
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    ...(opts.description && { description: opts.description }),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-US",
    ...(opts.breadcrumb && { breadcrumb: { "@id": `${opts.url}#breadcrumb` } }),
    ...(opts.mainEntity && { mainEntity: { "@id": opts.mainEntity } }),
  };
}

/** Rizing AI Audit tool. Render on the page that hosts the tool (it lives on audit.rizingmetrics.com). */
export function webApplicationNode(pageUrl: string = AUDIT_URL) {
  return {
    "@type": "WebApplication",
    "@id": `${pageUrl}#webapp`,
    name: "Rizing AI Audit",
    url: pageUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Free AI visibility audit that checks a website across AI visibility, on-page SEO, performance, local search and technical factors. No login required.",
    provider: { "@id": ORG_ID },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
