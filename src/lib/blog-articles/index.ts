// Article bodies and FAQs for the posts in this folder, keyed by slug.
// blog-bodies.ts and blog-faq.ts merge these into their own maps.

import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

import * as healthcareMaryland from "./seo-for-healthcare-firms-maryland";
import * as aiContentStrategy from "./ai-content-strategy";
import * as aiSearchPresence from "./ai-search-presence-optimization";
import * as aiContentChecklist from "./ai-content-optimization-checklist";
import * as aiChatbotVisibility from "./ai-chatbot-visibility";
import * as aiCitationBrandMentions from "./ai-citation-brand-mentions-optimization";
import * as seoVsGeoVsAeo from "./seo-vs-geo-vs-aeo";
import * as perplexitySeo from "./perplexity-seo-optimization";
import * as geminiSearch from "./gemini-search-optimization";
import * as getCitedAiOverviews from "./get-cited-in-google-ai-overviews";
import * as chatgptSeo from "./chatgpt-seo-optimization";
import * as recommendedByChatgpt from "./get-business-recommended-by-chatgpt";
import * as isSeoDead2027 from "./is-seo-dead-in-2027";
import * as seoTrends2027 from "./seo-trends-2027";
import * as decemberCoreUpdate from "./december-2026-google-core-update";
import * as localSeo2027 from "./local-seo-2027";
import * as whatWorksLocalSearch from "./what-works-local-search-optimization";
import * as scaledContentMultiCity from "./scaled-content-policy-multi-city-service-pages";
import * as aiLocalRecommendationsDiffer from "./ai-local-business-recommendations-differ";
import * as aiOverviewsLocalSearch from "./ai-overviews-local-search-what-replaces-the-click";
import * as searchConsoleGenAiReport from "./search-console-generative-ai-performance-report";
import * as localSeoAgencyOneLocation from "./local-seo-agency-worth-it-one-location-business";
import * as listingOptimizationApplyBing from "./local-business-listing-optimization-apple-maps-bing-ai";
import * as blockAiTrainingVsSearch from "./block-ai-training-bots-vs-ai-search-crawlers";
import * as startupsChooseAws from "./why-startups-choose-aws-development-for-scale";
import * as whenAppNeedsAws from "./when-your-app-needs-custom-aws-development";
import * as customVsShopify from "./custom-vs-shopify-ecommerce-development";
import * as seoFriendlyEcommerce from "./seo-friendly-ecommerce-development-technical-guide";
import * as mobileFirstEcommerce from "./mobile-first-ecommerce-development-essential-guide";
import * as reactWorthIt2027 from "./is-react-development-still-worth-it-in-2027";
import * as reactMistakes from "./mistakes-that-slow-down-react-development";
import * as reactSeoProblems from "./seo-problems-in-react-development";
import * as customShopifyWorthIt from "./custom-shopify-development-worth-it";
import * as customWordpressWorthIt from "./is-custom-wordpress-development-worth-it-in-2027";
import * as movingOffWixSquarespace from "./moving-off-wix-or-squarespace-via-wordpress-development";
import * as migratingToShopify from "./migrating-to-shopify-without-losing-rankings";

type Article = { body: ArticleSection[]; faqs: PostFaq[] };

const articles: Record<string, Article> = {
  "seo-for-healthcare-firms-maryland": healthcareMaryland,
  "ai-content-strategy": aiContentStrategy,
  "ai-search-presence-optimization": aiSearchPresence,
  "ai-content-optimization-checklist": aiContentChecklist,
  "ai-chatbot-visibility": aiChatbotVisibility,
  "ai-citation-brand-mentions-optimization": aiCitationBrandMentions,
  "seo-vs-geo-vs-aeo": seoVsGeoVsAeo,
  "perplexity-seo-optimization": perplexitySeo,
  "gemini-search-optimization": geminiSearch,
  "get-cited-in-google-ai-overviews": getCitedAiOverviews,
  "chatgpt-seo-optimization": chatgptSeo,
  "get-business-recommended-by-chatgpt": recommendedByChatgpt,
  "is-seo-dead-in-2027": isSeoDead2027,
  "seo-trends-2027": seoTrends2027,
  "december-2026-google-core-update": decemberCoreUpdate,
  "local-seo-2027": localSeo2027,
  "what-works-local-search-optimization": whatWorksLocalSearch,
  "scaled-content-policy-multi-city-service-pages": scaledContentMultiCity,
  "ai-local-business-recommendations-differ": aiLocalRecommendationsDiffer,
  "ai-overviews-local-search-what-replaces-the-click": aiOverviewsLocalSearch,
  "search-console-generative-ai-performance-report": searchConsoleGenAiReport,
  "local-seo-agency-worth-it-one-location-business": localSeoAgencyOneLocation,
  "local-business-listing-optimization-apple-maps-bing-ai": listingOptimizationApplyBing,
  "block-ai-training-bots-vs-ai-search-crawlers": blockAiTrainingVsSearch,
  "why-startups-choose-aws-development-for-scale": startupsChooseAws,
  "when-your-app-needs-custom-aws-development": whenAppNeedsAws,
  "custom-vs-shopify-ecommerce-development": customVsShopify,
  "seo-friendly-ecommerce-development-technical-guide": seoFriendlyEcommerce,
  "mobile-first-ecommerce-development-essential-guide": mobileFirstEcommerce,
  "is-react-development-still-worth-it-in-2027": reactWorthIt2027,
  "mistakes-that-slow-down-react-development": reactMistakes,
  "seo-problems-in-react-development": reactSeoProblems,
  "custom-shopify-development-worth-it": customShopifyWorthIt,
  "migrating-to-shopify-without-losing-rankings": migratingToShopify,
  "moving-off-wix-or-squarespace-via-wordpress-development": movingOffWixSquarespace,
  "is-custom-wordpress-development-worth-it-in-2027": customWordpressWorthIt,
};

export const articleBodies: Record<string, ArticleSection[]> = Object.fromEntries(
  Object.entries(articles).map(([slug, a]) => [slug, a.body]),
);

export const articleFaqs: Record<string, PostFaq[]> = Object.fromEntries(
  Object.entries(articles).map(([slug, a]) => [slug, a.faqs]),
);
