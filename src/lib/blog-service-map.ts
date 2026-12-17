

import { posts, type BlogPost } from "@/lib/blog-data";
import { services } from "@/lib/services-data";
import { itServices } from "@/lib/it-services-data";

export interface RelatedService {
  slug: string;
  /** Set when the slug belongs to an IT service (/it-services/...), not an SEO service. */
  section?: "it-services";
  /** Descriptive anchor/CTA text. Never "learn more" — the anchor is a signal. */
  cta: string;
}

/**
 * What the article's closing card renders: the mapped service plus its short
 * name. The button shows "Explore our {name}" (a full `cta` sentence was too
 * long for a pill button and got clipped); the `cta` sentence is kept as a
 * wrapped text link under the buttons so the descriptive anchor still ships.
 */
export interface RelatedServiceLink extends RelatedService {
  name: string;
  href: string;
}

export const blogServiceMap: Record<string, RelatedService> = {
  "moving-off-wix-or-squarespace-via-wordpress-development": {
    slug: "wordpress-development",
    section: "it-services",
    cta: "See how our WordPress development service plans the content inventory, redirect map and technical checks for a platform move",
  },
  "is-custom-wordpress-development-worth-it-in-2027": {
    slug: "wordpress-development",
    section: "it-services",
    cta: "See how our WordPress development service finds the smallest change that solves your site's real problem",
  },
  "migrating-to-shopify-without-losing-rankings": {
    slug: "shopify-development",
    section: "it-services",
    cta: "See how our Shopify development service moves stores with the redirect map, content and technical checks planned from the start",
  },
  "custom-shopify-development-worth-it": {
    slug: "shopify-development",
    section: "it-services",
    cta: "See how our Shopify development service finds the smallest change that solves your store's real problem",
  },
  "seo-problems-in-react-development": {
    slug: "technical-seo",
    cta: "See how our technical SEO service reviews rendering, crawl settings and page speed on JavaScript-heavy sites",
  },
  "mistakes-that-slow-down-react-development": {
    slug: "react-development",
    section: "it-services",
    cta: "See how our React development service keeps component structure, data handling and testing clean as a product grows",
  },
  "is-react-development-still-worth-it-in-2027": {
    slug: "react-development",
    section: "it-services",
    cta: "See how our React development service builds fast, maintainable interfaces that stay easy for search engines to read",
  },
  "mobile-first-ecommerce-development-essential-guide": {
    slug: "ecommerce-development",
    section: "it-services",
    cta: "See how our e-commerce development service builds fast, mobile-friendly stores that search engines can read",
  },
  "seo-friendly-ecommerce-development-technical-guide": {
    slug: "technical-seo",
    cta: "See how our technical SEO service reviews store architecture, crawl rules and page speed",
  },
  "custom-vs-shopify-ecommerce-development": {
    slug: "ecommerce-development",
    section: "it-services",
    cta: "See how our e-commerce development service helps you choose and build the store that fits your business",
  },
  "when-your-app-needs-custom-aws-development": {
    slug: "aws-development",
    section: "it-services",
    cta: "See how our AWS development services fit infrastructure to the app you actually run",
  },
  "why-startups-choose-aws-development-for-scale": {
    slug: "aws-development",
    section: "it-services",
    cta: "See how our AWS development services set up architecture, deployment and cost control for growing products",
  },
  "local-seo-agency-worth-it-one-location-business": {
    slug: "local-seo",
    cta: "See how our local SEO services help a single-location business get found and chosen",
  },
  "local-business-listing-optimization-apple-maps-bing-ai": {
    slug: "google-business-profile-optimization",
    cta: "See how our Google Business Profile optimization service keeps your listings accurate and complete",
  },
  "block-ai-training-bots-vs-ai-search-crawlers": {
    slug: "technical-seo",
    cta: "See how our technical SEO service reviews your robots.txt and crawler settings",
  },
  "scaled-content-policy-multi-city-service-pages": {
    slug: "local-seo",
    cta: "See how our local SEO services plan location pages that deserve to exist and hold up over time",
  },
  "ai-local-business-recommendations-differ": {
    slug: "answer-engine-optimization",
    cta: "See how our answer engine optimization service builds visibility across ChatGPT, Gemini and Perplexity",
  },
  "ai-overviews-local-search-what-replaces-the-click": {
    slug: "google-business-profile-optimization",
    cta: "See how our Google Business Profile optimization service turns profile views into calls and bookings",
  },
  "search-console-generative-ai-performance-report": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service turns Search Console AI data into decisions",
  },
  "is-seo-dead-in-2027": {
    slug: "organic-seo-services",
    cta: "See how our organic SEO services protect the pages that earn leads as search changes",
  },
  "seo-trends-2027": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service helps your business get found and described accurately",
  },
  "december-2026-google-core-update": {
    slug: "website-seo-audit",
    cta: "See how our website SEO audit finds the fundamentals to fix before and after a core update",
  },
  "local-seo-2027": {
    slug: "local-seo",
    cta: "See how our local SEO services build the profile, pages, and reviews that win local customers",
  },
  "what-works-local-search-optimization": {
    slug: "google-business-profile-optimization",
    cta: "See how our Google Business Profile optimization service keeps your profile accurate and converting",
  },
  "how-to-get-recommended-by-ai-search-engines": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service gets your business found and trusted by AI search",
  },
  "how-to-hire-an-seo-agency": {
    slug: "website-seo-audit",
    cta: "See how our website SEO audit shows how we think before you commit to anything",
  },
  "seo-vs-ppc-for-local-businesses": {
    slug: "local-seo",
    cta: "See how our local SEO services build lead flow that keeps working after the ad budget stops",
  },
  "google-business-profile-posts-and-updates": {
    slug: "google-business-profile-optimization",
    cta: "See how our Google Business Profile optimization service keeps your profile accurate and converting",
  },
  "seo-for-contractors-and-home-service-businesses": {
    slug: "local-seo",
    cta: "See how our local SEO services help contractors win more calls in the areas they serve",
  },
  "local-seo-cost": {
    slug: "local-seo",
    cta: "See what our local SEO services include and how we scope them",
  },
  "what-is-llms-txt": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service builds the foundations AI tools rely on",
  },
  "how-to-rank-in-perplexity-and-gemini": {
    slug: "local-seo",
    cta: "See how our local SEO services help businesses get named in AI answers",
  },
  "google-ai-overviews-optimization": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service improves AI Overview visibility",
  },
  "ai-visibility-metrics": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service measures results",
  },
  "ai-share-of-voice": {
    slug: "ai-visibility-optimization",
    cta: "See our AI visibility optimization service",
  },
  "ai-seo-roi": {
    slug: "organic-seo-services",
    cta: "See how our organic SEO services report on ROI",
  },
  "people-also-ask-optimization": {
    slug: "answer-engine-optimization",
    cta: "See how our answer engine optimization targets People Also Ask",
  },
  "featured-snippets-vs-ai-overviews": {
    slug: "answer-engine-optimization",
    cta: "See how our answer engine optimization covers snippets and AI Overviews",
  },
  "local-citations": {
    slug: "local-seo",
    cta: "See how our local SEO services build citations",
  },
  "content-audit": {
    slug: "website-seo-audit",
    cta: "See our SEO audit services",
  },
  "how-to-do-an-seo-audit": {
    slug: "website-seo-audit",
    cta: "See our SEO audit services",
  },
  "b2b-seo": {
    slug: "organic-seo-services",
    cta: "Explore our organic SEO services",
  },
  "on-page-seo-checklist": {
    slug: "organic-seo-services",
    cta: "Explore our organic SEO services",
  },
  "chatgpt-seo": {
    slug: "ai-visibility-optimization",
    cta: "See our AI visibility optimization service",
  },
  "what-is-answer-engine-optimization": {
    slug: "answer-engine-optimization",
    cta: "Explore our answer engine optimization services",
  },
  "how-to-get-a-google-knowledge-panel": {
    slug: "ai-visibility-optimization",
    cta: "See our AI visibility optimization service",
  },
  "crawled-currently-not-indexed": {
    slug: "technical-seo",
    cta: "See our technical SEO services",
  },
  "website-migration-seo": {
    slug: "technical-seo",
    cta: "See how our technical SEO services handle migrations",
  },
  "site-architecture-seo": {
    slug: "technical-seo",
    cta: "See our technical SEO services",
  },
  "how-long-does-seo-take": {
    slug: "organic-seo-services",
    cta: "Explore our organic SEO services",
  },
  "how-to-remove-fake-google-reviews": {
    slug: "google-business-profile-optimization",
    cta: "See our Google Maps SEO service",
  },
  "how-to-get-more-google-reviews": {
    slug: "google-business-profile-optimization",
    cta: "See our Google Maps SEO service",
  },
  "link-reclamation": {
    slug: "link-building-digital-pr",
    cta: "See our link building services",
  },
  "service-area-business-seo": {
    slug: "local-seo",
    cta: "See our local SEO services for service businesses",
  },
  "nap-consistency": {
    slug: "local-seo",
    cta: "See how our local SEO services clean up citations",
  },
  "multiple-location-seo": {
    slug: "local-seo",
    cta: "See our local SEO services",
  },
  "chatgpt-brand-mentions": {
    slug: "ai-visibility-optimization",
    cta: "See our AI visibility optimization service",
  },
  "seo-audit-report": {
    slug: "website-seo-audit",
    cta: "See how our SEO audit services report findings",
  },
  "local-seo-audit": {
    slug: "local-seo",
    cta: "See our local SEO services in Maryland",
  },
  "faq-schema": {
    slug: "answer-engine-optimization",
    cta: "Explore our answer engine optimization services",
  },
  "how-many-backlinks-do-i-need": {
    slug: "link-building-digital-pr",
    cta: "See how our link building services set targets",
  },
  "haro-alternatives": {
    slug: "link-building-digital-pr",
    cta: "See our digital PR services",
  },
  "site-speed-optimization-service": {
    slug: "technical-seo",
    cta: "See what our technical SEO work covers",
  },
  "seo-content-services": {
    slug: "seo-content-services",
    cta: "See our SEO content services",
  },
  "how-much-do-seo-services-cost": {
    slug: "organic-seo-services",
    cta: "Explore our organic SEO services",
  },
  "featured-snippet-optimization": {
    slug: "answer-engine-optimization",
    cta: "Explore Answer Engine Optimization",
  },
  "broken-link-building": {
    slug: "link-building-digital-pr",
    cta: "See our link building and digital PR",
  },
  "toxic-backlinks-disavow": {
    slug: "link-building-digital-pr",
    cta: "See how our link building starts with a backlink audit",
  },
  "google-business-profile-categories": {
    slug: "google-business-profile-optimization",
    cta: "See our Google Maps SEO service",
  },
  "how-to-respond-to-google-reviews": {
    slug: "google-business-profile-optimization",
    cta: "See our Google Maps SEO service",
  },
  "google-business-profile-suspended": {
    slug: "google-business-profile-optimization",
    cta: "See our Google Maps SEO service",
  },
  "local-seo-benefits": {
    slug: "local-seo",
    cta: "See our local SEO services in Maryland",
  },
  "how-to-rank-in-the-google-map-pack": {
    slug: "local-seo",
    cta: "See our local SEO services in Maryland",
  },
  "best-ai-seo-agencies": {
    slug: "ai-visibility-optimization",
    cta: "See our AI Visibility Optimization service",
  },
  "aeo-agency-vs-geo-agency-vs-llm-seo-agency": {
    slug: "answer-engine-optimization",
    cta: "Explore Answer Engine Optimization",
  },
  "what-is-ai-visibility": {
    slug: "ai-visibility-optimization",
    cta: "See how AI Visibility Optimization works",
  },
  "aeo-vs-seo-vs-geo": {
    slug: "answer-engine-optimization",
    cta: "Explore Answer Engine Optimization",
  },
  "local-business-ai-seo-guide": {
    slug: "local-seo",
    cta: "See our Local SEO services",
  },
  "what-is-ai-seo": {
    slug: "ai-visibility-optimization",
    cta: "See our AI Visibility Optimization service",
  },
  "why-is-my-business-not-showing-up-on-google": {
    slug: "local-seo",
    cta: "See our Local SEO services",
  },
  "how-local-businesses-get-found-in-ai-search": {
    slug: "ai-visibility-optimization",
    cta: "See our AI Visibility Optimization service",
  },
  "fix-core-web-vitals-2025": {
    slug: "technical-seo",
    cta: "See our Technical SEO services",
  },
  "eeat-guide-google-rankings": {
    slug: "organic-seo-services",
    cta: "Explore our organic SEO services",
  },
  "link-building-strategies-2026": {
    slug: "link-building-digital-pr",
    cta: "See our link building and digital PR",
  },
  "technical-seo-audit-checklist": {
    slug: "website-seo-audit",
    cta: "Get a comprehensive website SEO audit",
  },
  "keyword-clustering-topical-authority": {
    slug: "organic-seo-services",
    cta: "Explore our organic SEO services",
  },
  "google-business-profile-optimization-guide": {
    slug: "google-business-profile-optimization",
    cta: "See our Google Maps SEO service",
  },
  "how-to-increase-organic-traffic": {
    slug: "organic-seo-services",
    cta: "Explore our organic SEO services",
  },
  "how-much-does-an-seo-audit-cost": {
    slug: "website-seo-audit",
    cta: "See what our website SEO audit covers",
  },
  "google-march-2025-core-update-analysis": {
    slug: "website-seo-audit",
    cta: "Get a comprehensive website SEO audit",
  },
  "geo-for-junk-removal-companies": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service gets junk removal companies found and described correctly in AI answers",
  },
  "local-seo-for-saas-software-companies": {
    slug: "local-seo",
    cta: "See how our local SEO services help software companies with a real local or regional presence get found and chosen",
  },
  "local-seo-for-junk-removal-companies": {
    slug: "local-seo",
    cta: "See how our local SEO services get junk removal companies found, reviewed and called in the areas they serve",
  },
  "seo-for-healthcare-firms-maryland": {
    slug: "local-seo",
    cta: "See how our local SEO services help Maryland healthcare practices get found with privacy-aware, trust-first SEO",
  },
  "ai-content-strategy": {
    slug: "seo-content-services",
    cta: "See how our SEO content services build content across every stage of the funnel",
  },
  "ai-search-presence-optimization": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service helps local and service-area businesses get named by AI tools",
  },
  "ai-content-optimization-checklist": {
    slug: "answer-engine-optimization",
    cta: "See how our answer engine optimization service structures pages so AI tools can quote them",
  },
  "ai-chatbot-visibility": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service measures and improves your presence across AI chatbots",
  },
  "ai-citation-brand-mentions-optimization": {
    slug: "link-building-digital-pr",
    cta: "See how our link building and digital PR service earns the citations and brand mentions AI tools rely on",
  },
  "seo-vs-geo-vs-aeo": {
    slug: "answer-engine-optimization",
    cta: "See how our answer engine optimization service fits alongside your SEO foundation",
  },
  "perplexity-seo-optimization": {
    slug: "answer-engine-optimization",
    cta: "See how our answer engine optimization service helps you become a cited source",
  },
  "gemini-search-optimization": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service improves how Google's AI describes your brand",
  },
  "get-cited-in-google-ai-overviews": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service improves your chances of being cited in AI Overviews",
  },
  "chatgpt-seo-optimization": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service helps ChatGPT find and describe your business",
  },
  "get-business-recommended-by-chatgpt": {
    slug: "ai-visibility-optimization",
    cta: "See how our AI visibility optimization service gets your business found and recommended by ChatGPT",
  },
};

export function relatedServiceFor(postSlug: string): RelatedServiceLink | undefined {
  const rel = blogServiceMap[postSlug];
  if (!rel) return undefined;
  const isIt = rel.section === "it-services";
  const service = (isIt ? itServices : services).find((s) => s.slug === rel.slug);
  return {
    ...rel,
    name: service?.shortName ?? "services",
    href: `/${isIt ? "it-services" : "services"}/${rel.slug}`,
  };
}

/** Fields a service page needs to render a related-article card. */
export type RelatedPost = Pick<BlogPost, "slug" | "title" | "excerpt" | "category" | "readTime">;

/**
 * Posts that funnel into a service, in blog index order (newest first).
 * Only the card fields are returned, so the article bodies stay out of the
 * client bundle that renders the service page.
 */
export function postsForService(
  serviceSlug: string,
  section?: RelatedService["section"],
): RelatedPost[] {
  return posts
    .filter((p) => {
      const rel = blogServiceMap[p.slug];
      return rel?.slug === serviceSlug && rel.section === section;
    })
    .map(({ slug, title, excerpt, category, readTime }) => ({
      slug,
      title,
      excerpt,
      category,
      readTime,
    }));
}
