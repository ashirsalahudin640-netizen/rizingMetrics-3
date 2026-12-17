import type { Metadata } from "next";
import MarketPage from "@/components/MarketPage";
import { SITE_URL, hasLocalIdentity, marylandAreas } from "@/lib/business";
import { LOCAL_BUSINESS_ID, ORG_ID, breadcrumbSchema } from "@/lib/schema";

const url = "/maryland";
const title = "Maryland SEO Company in St. Mary's County";
const description =
  "Maryland SEO company in Lexington Park, St. Mary's County. Organic, local, technical and AI search SEO for Maryland businesses. From $257/mo, no contracts.";
const images = [{ url: "/images/local-seo-map.png", width: 1920, height: 1080, alt: "Rizing Metrics, Maryland SEO company" }];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", siteName: "Rizing Metrics", locale: "en_US", images },
  twitter: { card: "summary_large_image", title, description, images: ["/images/local-seo-map.png"] },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "SEO Services in Maryland",
    serviceType: "Search Engine Optimization",
    description,
    url: `${SITE_URL}${url}`,
    provider: { "@id": hasLocalIdentity ? LOCAL_BUSINESS_ID : ORG_ID },
    areaServed: { "@type": "State", name: "Maryland" },
    offers: { "@type": "Offer", price: "257", priceCurrency: "USD" },
  },
  breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Maryland", url: `${SITE_URL}${url}` }]),
];

export default function MarylandPage() {
  return (
    <>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <MarketPage
        market="Maryland"
        title="Maryland SEO company"
        tagline="Based in Lexington Park, St. Mary's County. Plans from $257 a month, no contract."
        photo={{ src: "/images/local-seo-map.png", alt: "A map of local search results across Southern Maryland" }}
        heading="Two kinds of results, two different fights"
        answer="Rizing Metrics is a Maryland SEO company based in Lexington Park, St. Mary's County. We provide organic SEO, local SEO, technical SEO, SEO content and AI search optimization for businesses across Maryland, with Google Maps work focused on Southern Maryland: St. Mary's, Calvert and Charles counties. Plans start at $257 a month with no lock-in contract."
        body={[
          "A Maryland business competes in two different places on Google, and they follow different rules. The map results, the local pack, are weighted by distance from the person searching, so a business ranks in the map near where it actually is. The ordinary organic results below the map are not limited that way, which is how a firm in Annapolis or Frederick can rank across the state for what it does.",
          "That decides the plan. For Google Maps we work where a business can genuinely win, which for a business based in Lexington Park is Southern Maryland. For organic search we build the service pages, location pages and content that let a Maryland business compete statewide, and nationally where it sells nationally.",
          "AI search adds a third layer. When someone asks ChatGPT, Gemini or Perplexity for an SEO company or a contractor in Maryland, the answer draws on reviews, directory listings, consistent business details and pages that state plainly what a business does and where. We work on those signals alongside the rankings.",
          "We are a small team, and you work with the people doing the work. Every engagement starts with a free audit, so the plan follows what your site and your market actually need rather than a fixed package.",
        ]}
        statsTitle="What you can check for yourself"
        stats={[
          { value: "3", label: "Southern Maryland counties we target for Google Maps: St. Mary's, Calvert and Charles" },
          { value: "9", label: "SEO services, from technical audits to AI visibility, run by one in-house team" },
          { value: "$257", label: "Monthly starting plan, with no lock-in contract" },
          { value: "0", label: "Ranking guarantees, because no honest agency can give one" },
        ]}
        areasTitle="Where in Maryland we work"
        areas={`${marylandAreas.join(", ")} in Southern Maryland for Google Maps work, and Baltimore, Annapolis, Columbia, Frederick, Rockville, Bethesda, Silver Spring, Towson, Hagerstown, Salisbury and businesses anywhere in Maryland for organic and AI search.`}
        other={{ name: "businesses across the United States", href: "/usa" }}
      />
    </>
  );
}
