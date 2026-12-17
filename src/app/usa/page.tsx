import type { Metadata } from "next";
import MarketPage from "@/components/MarketPage";
import { SITE_URL } from "@/lib/business";
import { ORG_ID, breadcrumbSchema } from "@/lib/schema";

const url = "/usa";
const title = "AI SEO Services USA, From $257/mo";
const description =
  "AI SEO services for US businesses from $257/mo: rank on Google and get named when customers ask ChatGPT, Gemini or Perplexity. No contracts. Free audit.";
const images = [{ url: "/images/nyc.jpg", width: 1280, height: 853, alt: "Rizing Metrics, AI SEO across the USA" }];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", siteName: "Rizing Metrics", locale: "en_US", images },
  twitter: { card: "summary_large_image", title, description, images: ["/images/nyc.jpg"] },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI SEO for US Businesses",
    serviceType: "AI Visibility & Search Optimization",
    description,
    url: `${SITE_URL}${url}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United States" },
    offers: { "@type": "Offer", price: "257", priceCurrency: "USD" },
  },
  breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "USA", url: `${SITE_URL}${url}` }]),
];

export default function UsaPage() {
  return (
    <>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <MarketPage
        market="the USA"
        title="AI SEO agency for US businesses"
        tagline="Google rankings and AI search visibility, from $257 a month."
        photo={{ src: "/images/nyc.jpg", alt: "The New York City skyline" }}
        heading="Two thirds of US searches end without a click"
        answer="Rizing Metrics provides AI SEO services for businesses across the United States, combining traditional Google optimization with AI visibility for ChatGPT, Google AI Overviews, and Perplexity. US local businesses and SMBs use our service to appear in AI chatbot recommendations when customers ask for local services, professionals, or businesses near them."
        body={[
          "Search changed shape in the United States before it changed anywhere else. SparkToro measured 68 percent of US Google searches ending without a click between January and April 2026, up from roughly 60 percent two years earlier. OpenAI reported 2.5 billion ChatGPT messages a day in July 2025. The question is no longer only where a business ranks, but whether it gets named at all.",
          "We tested that directly. Asking four AI tools to recommend a roofer in one town on the same day produced thirteen different companies, and not one appeared on all four lists. The reasons the tools gave had little to do with Google position: review counts, license numbers, profile fields, a press release, and pages about the town itself.",
          "An AI SEO agency has to work on both layers. The organic and technical foundations that have always decided rankings, and the entity consistency, structured data and citable content that decide whether ChatGPT, Gemini and Perplexity can describe a business accurately enough to recommend it.",
          "We serve US businesses across trades and home services, professional services, healthcare, legal, real estate, hospitality, retail and B2B.",
        ]}
        statsTitle="Search in the US, by the numbers"
        stats={[
          { value: "68%", label: "Of US Google searches ended without a click (SparkToro, January to April 2026)" },
          { value: "2.5B", label: "ChatGPT messages a day, OpenAI's own figure, July 2025" },
          { value: "13", label: "Companies named when we asked four AI tools for one roofer on the same day" },
          { value: "0", label: "Of those thirteen appeared on all four lists" },
        ]}
        areasTitle="Where in the US we work"
        areas="New York, Los Angeles, Chicago, Houston, Phoenix, Philadelphia, San Antonio, San Diego, Dallas, San Jose, Austin, Jacksonville, Fort Worth, Columbus, Charlotte, Indianapolis, Seattle, Denver, Nashville, Las Vegas, Portland, Baltimore, Milwaukee, Albuquerque, Tucson, Sacramento, and every other US metro area."
        other={{ name: "Maryland businesses", href: "/maryland" }}
      />
    </>
  );
}
